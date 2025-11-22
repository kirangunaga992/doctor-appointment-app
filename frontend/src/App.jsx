import { useState } from 'react'

function App() {
  // --- STATE VARIABLES ---
  const [page, setPage] = useState("login") // Controls what screen we see ("login" or "dashboard")
  const [currentUser, setCurrentUser] = useState(null) // Stores the logged-in user's data
  
  // Forms State
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [name, setName] = useState("")

  // Fake Doctors List (Usually this comes from DB, but we mock it for simplicity)
  const doctors = [
    { id: 1, name: "Dr. Strange", special: "Surgeon" },
    { id: 2, name: "Dr. House", special: "Diagnostics" },
    { id: 3, name: "Dr. Who", special: "Time Travel" }
  ]

  // --- FUNCTIONS ---

  // 1. REGISTER
  async function register(e) {
    e.preventDefault()
    const res = await fetch('http://localhost:5000/api/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, password }),
    })
    const data = await res.json()
    if (data.user) alert("Registered! Now please Login.")
    else alert(data.message)
  }

  // 2. LOGIN
  async function login(e) {
    e.preventDefault()
    const res = await fetch('http://localhost:5000/api/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    })
    const data = await res.json()
    
    if (data.success) {
      setCurrentUser(data) // Save user data (id, name)
      setPage("dashboard") // Switch screens
    } else {
      alert(data.message)
    }
  }

  // 3. BOOK APPOINTMENT
  async function bookAppointment(doctorName) {
    const res = await fetch('http://localhost:5000/api/book', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        userId: currentUser.userId, // The ID of the person logged in
        doctorName: doctorName,
        date: "2025-11-25", // Mock date for now
        time: "10:00 AM"    // Mock time for now
      }),
    })
    const data = await res.json()
    if (data.success) alert("Appointment Booked with " + doctorName + "!")
    else alert("Error booking")
  }

  // --- THE "VIEW" (What the user sees) ---
  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      
      {/* SCREEN 1: LOGIN / REGISTER */}
      {page === "login" && (
        <div>
          <h1>🩺 Doctor App</h1>
          
          <div style={{ border: "1px solid #ccc", padding: "20px", marginBottom: "20px" }}>
            <h3>Login</h3>
            <input placeholder="Email" onChange={e => setEmail(e.target.value)} /> <br /><br />
            <input type="password" placeholder="Password" onChange={e => setPassword(e.target.value)} /> <br /><br />
            <button onClick={login}>Login</button>
          </div>

          <div style={{ border: "1px solid #ccc", padding: "20px" }}>
            <h3>New User? Register</h3>
            <input placeholder="Name" onChange={e => setName(e.target.value)} /> <br /><br />
            <input placeholder="Email" onChange={e => setEmail(e.target.value)} /> <br /><br />
            <input type="password" placeholder="Password" onChange={e => setPassword(e.target.value)} /> <br /><br />
            <button onClick={register}>Register</button>
          </div>
        </div>
      )}

      {/* SCREEN 2: DASHBOARD (Only visible after login) */}
      {page === "dashboard" && (
        <div>
          <h1>Welcome, {currentUser.name}!</h1>
          <p>Select a doctor to book instantly:</p>
          
          {doctors.map(doc => (
            <div key={doc.id} style={{ border: "1px solid green", margin: "10px", padding: "10px" }}>
              <h3>👨‍⚕️ {doc.name}</h3>
              <p>Specialist: {doc.special}</p>
              <button onClick={() => bookAppointment(doc.name)}>
                Book Appointment (10:00 AM)
              </button>
            </div>
          ))}
          
          <br />
          <button onClick={() => setPage("login")}>Logout</button>
        </div>
      )}

    </div>
  )
}

export default App