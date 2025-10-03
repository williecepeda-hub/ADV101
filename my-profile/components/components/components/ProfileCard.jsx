export default function ProfileCard() {
  return (
    <div style={{
      border: "1px solid #ddd",
      borderRadius: "10px",
      padding: "20px",
      maxWidth: "300px",
      margin: "0 auto",
      textAlign: "center",
      boxShadow: "0 4px 8px rgba(0,0,0,0.1)"
    }}>
      <img 
        src="https://picsum.photos/200" 
        alt="Profile"
        style={{ borderRadius: "50%", marginBottom: "15px" }}
      />
      <h2>Your Name</h2>
      <p>Age: 20</p>
      <p>A short description about yourself goes here.</p>
    </div>
  );
}
