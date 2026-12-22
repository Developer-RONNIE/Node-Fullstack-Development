import { useParams } from "react-router-dom";

export default function ProductDetail() {
  const { id } = useParams();
  return <h1 style={{ padding: "2rem" }}>Viewing Product ID: {id}</h1>;
}
