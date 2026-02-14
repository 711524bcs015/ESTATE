import { useLocation, useNavigate } from "react-router-dom";

export default function PropertyDetails() {
  const navigate = useNavigate();
  const { state } = useLocation();

  if (!state) {
    return <h2 style={{ textAlign: "center" }}>No Property Data Found</h2>;
  }

  return (
    <div className="details-page">
      <div className="details-card">
        <h2>{state.title}</h2>
        <p><strong>Location:</strong> {state.location}</p>
        <p><strong>Description:</strong> {state.description}</p>
        <p className="price">{state.price}</p>

        <button onClick={() => navigate(-1)}>⬅ Back</button>
      </div>
    </div>
  );
}
