export default function Card({ name, title }) {
  return (
    <div style={{
      border: "1px solid gray",
      borderRadius: "5px",
      padding: "10px",
      margin: "5px",
      width: "200px",
      textAlign: "center",
      boxShadow: "2px 2px 5px rgba(0,0,0,0.2)"
    }}>
      <h2>{name}</h2>
      <p>{title}</p>
    </div>
  );
}
