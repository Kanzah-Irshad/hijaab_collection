export default function HijabCard({ hijab }) {
  return (
    <div className="card">
      <img src={hijab.image} alt={hijab.name} />
      <h2>{hijab.name}</h2>
      <p>{hijab.description}</p>
      <p>Price: ${hijab.price}</p>
    </div>
  );
}
