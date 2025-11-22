const testBooking = async () => {
  console.log("🤖 Robot: Booking an appointment with Dr. Strange...");

  try {
    // 1. First, we need to pretend we are Kiran
    // In a real app, we get this ID from the Login step. 
    // For now, I will use the ID from your previous success message.
    // If this fails, we might need to login again to get a fresh ID.
    
    const response = await fetch('http://localhost:5000/api/book', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        userId: "6568f... (Automation)", // We just put a placeholder for testing
        doctorName: "Dr. Strange",
        date: "2025-12-01",
        time: "10:30 AM"
      })
    });

    const data = await response.json();

    if (response.ok) {
      console.log("✅ BOOKING SUCCESS!");
      console.log("Message:", data.message);
      console.log("Appointment Details:", data.data);
    } else {
      console.log("❌ BOOKING FAILED");
      console.log("Reason:", data.message);
    }

  } catch (error) {
    console.log("❌ NETWORK ERROR:", error.message);
  }
};

testBooking();