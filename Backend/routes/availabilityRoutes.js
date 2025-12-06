// routes/availability.js - UPDATED
const express = require('express');
const router = express.Router();
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

// Get availability for service provider
router.get('/:providerId', async (req, res) => {
  try {
    const { providerId } = req.params;
    
    const availability = await prisma.availability.findMany({
      where: { user_id: parseInt(providerId) }
    });

    console.log("Fetched availability:", availability);
    res.json({ success: true, data: availability });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  } 
});

// Update availability slot (toggle active/inactive, update max customers)
router.patch('/:slotId', async (req, res) => {
  try {
    const { slotId } = req.params;
    const { is_active, max_customers } = req.body;
    
    const updatedSlot = await prisma.availability.update({
      where: { id: parseInt(slotId) },
      data: {
        ...(is_active !== undefined && { is_active }),
        ...(max_customers !== undefined && { max_customers })
      }
    });
    
    res.json({ success: true, data: updatedSlot });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// ========== TIME SLOTS ROUTES ==========

// Get all time slots for provider
router.get('/:providerId/slots', async (req, res) => {
  try {
    const { providerId } = req.params;
    
    const timeSlots = await prisma.time_slots.findMany({
      where: { user_id: parseInt(providerId) },
      orderBy: [{ day_of_week: 'asc' }, { start_time: 'asc' }]
    });
    
    console.log("Fetched time slots:", timeSlots);
    res.json({ success: true, data: timeSlots });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Generate time slots for a specific day
router.post('/:providerId/generate-slots', async (req, res) => {
  try {
    const { providerId } = req.params;
    const { day_of_week, start_time, end_time } = req.body;
    
    console.log("Generating slots for:", { providerId, day_of_week, start_time, end_time });
    
    // Delete existing slots for this day
    await prisma.time_slots.deleteMany({
      where: { 
        user_id: parseInt(providerId),
        day_of_week: day_of_week 
      }
    });
    
    // Generate new slots
    const slots = [];
    const [startHour, startMinute] = start_time.split(':').map(Number);
    const [endHour, endMinute] = end_time.split(':').map(Number);
    
    let currentHour = startHour;
    
    while (currentHour < endHour) {
      const slotStart = `${currentHour.toString().padStart(2, '0')}:${startMinute.toString().padStart(2, '0')}`;
      const slotEnd = `${(currentHour + 1).toString().padStart(2, '0')}:${startMinute.toString().padStart(2, '0')}`;
      
      slots.push({
        user_id: parseInt(providerId),
        day_of_week: day_of_week,
        start_time: slotStart,
        end_time: slotEnd,
        is_active: true,
        max_customers: 1,
        booked_count: 0,
        is_blocked: false
      });
      
      currentHour += 1;
    }
    
    // Create all slots
    const createdSlots = await prisma.time_slots.createMany({
      data: slots
    });
    
    console.log(`Generated ${slots.length} slots for ${day_of_week}`);
    
    res.json({ 
      success: true, 
      message: `${slots.length} slots generated for ${day_of_week}`,
      data: createdSlots 
    });
  } catch (error) {
    console.error("Error generating slots:", error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// Update individual time slot
router.patch('/slots/:slotId', async (req, res) => {
  try {
    const { slotId } = req.params;
    const { is_active, max_customers, is_blocked } = req.body;
    
    console.log("Updating time slot:", { slotId, is_active, max_customers, is_blocked });
    
    const updateData = {};
    if (is_active !== undefined) updateData.is_active = is_active;
    if (max_customers !== undefined) updateData.max_customers = parseInt(max_customers);
    if (is_blocked !== undefined) updateData.is_blocked = is_blocked;
    
    const updatedSlot = await prisma.time_slots.update({
      where: { id: parseInt(slotId) },
      data: updateData
    });
    
    res.json({ success: true, data: updatedSlot });
  } catch (error) {
    console.error("Error updating time slot:", error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// Delete individual time slot
router.delete('/slots/:slotId', async (req, res) => {
  try {
    const { slotId } = req.params;
    
    console.log("Deleting time slot:", slotId);
    
    await prisma.time_slots.delete({
      where: { id: parseInt(slotId) }
    });
    
    res.json({ success: true, message: 'Time slot deleted successfully' });
  } catch (error) {
    console.error("Error deleting time slot:", error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// Bulk update time slots (for multiple operations)
router.post('/:providerId/slots/bulk-update', async (req, res) => {
  try {
    const { providerId } = req.params;
    const { operations } = req.body; // Array of { slotId, updates }
    
    const results = [];
    
    for (const operation of operations) {
      const { slotId, updates } = operation;
      
      const updatedSlot = await prisma.time_slots.update({
        where: { id: parseInt(slotId), user_id: parseInt(providerId) },
        data: updates
      });
      
      results.push(updatedSlot);
    }
    
    res.json({ success: true, data: results, message: `${results.length} slots updated` });
  } catch (error) {
    console.error("Error in bulk update:", error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// ========== DATE EXCEPTIONS ROUTES ==========

// Get date exceptions
router.get('/:providerId/exceptions', async (req, res) => {
  try {
    const { providerId } = req.params;
    
    const exceptions = await prisma.availability_slots.findMany({
      where: { user_id: parseInt(providerId) },
      orderBy: { date: 'asc' }
    });
    
    console.log("Fetched date exceptions:", exceptions);
    res.json({ success: true, data: exceptions });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Add date exception
router.post('/:providerId/exceptions', async (req, res) => {
  try {
    const { providerId } = req.params;
    const { date, start_time, end_time, is_blocked, reason } = req.body;
    
    console.log("Adding date exception:", { date, start_time, end_time, is_blocked, reason });
    
    const exception = await prisma.availability_slots.create({
      data: {
        user_id: parseInt(providerId),
        date: new Date(date),
        start_time,
        end_time,
        is_blocked: is_blocked || false,
        reason
      }
    });
    
    res.json({ success: true, data: exception });
  } catch (error) {
    console.error("Error adding date exception:", error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// Remove date exception
router.delete('/exceptions/:exceptionId', async (req, res) => {
  try {
    const { exceptionId } = req.params;
    
    console.log("Removing date exception:", exceptionId);
    
    await prisma.availability_slots.delete({
      where: { id: parseInt(exceptionId) }
    });
    
    res.json({ success: true, message: 'Date exception removed successfully' });
  } catch (error) {
    console.error("Error removing date exception:", error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// Update date exception
router.patch('/exceptions/:exceptionId', async (req, res) => {
  try {
    const { exceptionId } = req.params;
    const { date, start_time, end_time, is_blocked, reason } = req.body;
    
    console.log("Updating date exception:", { exceptionId, date, start_time, end_time, is_blocked, reason });
    
    const updateData = {};
    if (date) updateData.date = new Date(date);
    if (start_time !== undefined) updateData.start_time = start_time;
    if (end_time !== undefined) updateData.end_time = end_time;
    if (is_blocked !== undefined) updateData.is_blocked = is_blocked;
    if (reason !== undefined) updateData.reason = reason;
    
    const updatedException = await prisma.availability_slots.update({
      where: { id: parseInt(exceptionId) },
      data: updateData
    });
    
    res.json({ success: true, data: updatedException });
  } catch (error) {
    console.error("Error updating date exception:", error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// ========== AVAILABILITY CHECK ROUTE ==========

// Check slot availability for booking
router.post('/:providerId/check-availability', async (req, res) => {
  try {
    const { providerId } = req.params;
    const { date, time } = req.body;
    
    console.log("Checking availability:", { providerId, date, time });
    
    const dayOfWeek = new Date(date).toLocaleDateString('en-US', { weekday: 'long' }).toUpperCase();
    
    // Check if time slot exists and is available
    const timeSlot = await prisma.time_slots.findFirst({
      where: {
        user_id: parseInt(providerId),
        day_of_week: dayOfWeek.charAt(0) + dayOfWeek.slice(1).toLowerCase(),
        start_time: time,
        is_active: true,
        is_blocked: false
      }
    });

    console.log(timeSlot);
    
    if (!timeSlot) {
      return res.json({ 
        success: true, 
        available: false, 
        reason: 'Time slot not available or blocked' 
      });
    }
    
    // Check max customers
    const existingBookings = await prisma.bookings.count({
      where: {
        serviceProviderId: parseInt(providerId),
        bookingDate: new Date(date),
        time: time,
        status: { not: 'CANCELLED' }
      }
    });
    
    if (existingBookings >= timeSlot.max_customers) {
      return res.json({ 
        success: true, 
        available: false, 
        reason: 'Slot fully booked' 
      });
    }
    
    // Check date-specific exceptions
    const exception = await prisma.time_slots.findFirst({
      where: {
        user_id: parseInt(providerId),
        date: new Date(date),
        start_time: { lte: time },
        end_time: { gt: time },
        is_blocked: true
      }
    });
    
    if (exception) {
      return res.json({ 
        success: true, 
        available: false, 
        reason: 'Date blocked by provider' 
      });
    }
    
    res.json({ 
      success: true, 
      available: true,
      slot: timeSlot,
      remainingSlots: timeSlot.max_customers - existingBookings
    });
    
  } catch (error) {
    console.error("Error checking availability:", error);
    res.status(500).json({ success: false, error: error.message });
  }
});

module.exports = router;