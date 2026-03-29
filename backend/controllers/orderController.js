const Order = require('../models/Order');
const Customer = require('../models/Customer');
const Coupon = require('../models/Coupon');
const DeliveryStaff = require('../models/DeliveryStaff');

// PLACE ORDER (with auto-assign + socket emit)
const placeOrder = async (req, res) => {
  try {
    const io = req.app.get('io');
    const { customerId, items, totalAmount, deliveryAddress, paymentMethod, couponCode, discountAmount, useWallet } = req.body;

    let finalAmount = totalAmount;
    let walletDeducted = 0;

    // Wallet deduction
    if (useWallet && customerId) {
      const customer = await Customer.findById(customerId);
      if (customer && customer.walletBalance > 0) {
        walletDeducted = Math.min(customer.walletBalance, totalAmount);
        finalAmount = totalAmount - walletDeducted;
        customer.walletBalance -= walletDeducted;
        await customer.save();
      }
    }

    const order = new Order({
      customer: customerId,
      items,
      totalAmount: finalAmount,
      deliveryAddress,
      paymentMethod,
      couponCode: couponCode || null,
      discountAmount: (discountAmount || 0) + walletDeducted,
      walletAmountUsed: walletDeducted
    });

    await order.save();

    // Increment coupon usage
    if (couponCode) {
      await Coupon.findOneAndUpdate(
        { code: couponCode.toUpperCase() },
        { $inc: { usedCount: 1 } }
      );
    }

    // Auto-assign the first available delivery partner
    let availablePartner = await DeliveryStaff.findOne({
      isAvailable: true,
      $or: [{ currentOrder: null }, { currentOrder: { $exists: false } }]
    });

    if (availablePartner) {
      availablePartner.currentOrder = order._id;
      availablePartner.isAvailable = false;
      await availablePartner.save();

      order.deliveryStaff = availablePartner._id;
      order.status = 'confirmed';
      await order.save();

      // Notify partner via socket
      if (io) {
        io.to('partner_' + availablePartner._id).emit('order_assigned', {
          orderId: order._id,
          message: 'New order assigned to you!'
        });
      }
    }

    res.status(201).json({ message: 'Order placed successfully', order, assignedTo: availablePartner ? availablePartner.name : null });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// GET ALL ORDERS (Admin)
const getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find()
      .populate('customer', 'name phone email')
      .populate('items.product', 'name price')
      .populate('deliveryStaff', 'name phone')
      .sort({ createdAt: -1 });
    res.status(200).json(orders);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// GET ORDERS BY CUSTOMER
const getCustomerOrders = async (req, res) => {
  try {
    const orders = await Order.find({ customer: req.params.customerId })
      .populate('items.product', 'name price image unit')
      .populate('deliveryStaff', 'name phone')
      .sort({ createdAt: -1 });
    res.status(200).json(orders);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// UPDATE ORDER STATUS (Admin)
const updateOrderStatus = async (req, res) => {
  try {
    const io = req.app.get('io');
    const { status, deliveryStaffId } = req.body;
    const update = { status };
    if (deliveryStaffId) update.deliveryStaff = deliveryStaffId;

    const order = await Order.findByIdAndUpdate(req.params.id, update, { new: true })
      .populate('customer', '_id');

    // Notify customer via socket
    if (io && order?.customer) {
      io.to('customer_' + order.customer._id).emit('order_updated', {
        orderId: order._id,
        status: order.status
      });
    }

    res.status(200).json({ message: 'Order status updated', order });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// CANCEL ORDER
const cancelOrder = async (req, res) => {
  try {
    const io = req.app.get('io');
    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status: 'cancelled' },
      { new: true }
    ).populate('customer', '_id');

    // Free up the partner if they were assigned
    if (order.deliveryStaff) {
      await DeliveryStaff.findByIdAndUpdate(order.deliveryStaff, {
        currentOrder: null,
        isAvailable: true
      });
    }

    if (io && order?.customer) {
      io.to('customer_' + order.customer._id).emit('order_updated', {
        orderId: order._id,
        status: 'cancelled'
      });
    }

    res.status(200).json({ message: 'Order cancelled', order });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// PARTNER UPDATE STATUS
const PARTNER_STATUS_FLOW = {
  confirmed: 'packed',
  packed: 'out_for_delivery',
  out_for_delivery: 'delivered'
};

const partnerUpdateStatus = async (req, res) => {
  try {
    const io = req.app.get('io');
    const order = await Order.findById(req.params.id).populate('customer', '_id');
    if (!order) return res.status(404).json({ message: 'Order not found' });

    const nextStatus = PARTNER_STATUS_FLOW[order.status];
    if (!nextStatus) return res.status(400).json({ message: 'Cannot advance order status from ' + order.status });

    order.status = nextStatus;
    await order.save();

    // Emit to customer room
    if (io && order.customer) {
      io.to('customer_' + order.customer._id).emit('order_updated', {
        orderId: order._id,
        status: nextStatus
      });
    }

    // On delivery complete — free up partner, increment their count
    if (nextStatus === 'delivered' && order.deliveryStaff) {
      await DeliveryStaff.findByIdAndUpdate(order.deliveryStaff, {
        currentOrder: null,
        isAvailable: true,
        $inc: { totalDeliveries: 1 }
      });

      // Notify partner to refresh (their order is done)
      if (io) {
        io.to('partner_' + order.deliveryStaff).emit('order_delivered', {
          orderId: order._id
        });
      }
    }

    res.status(200).json({ message: 'Status updated to ' + nextStatus, order });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

module.exports = { placeOrder, getAllOrders, getCustomerOrders, updateOrderStatus, cancelOrder, partnerUpdateStatus };