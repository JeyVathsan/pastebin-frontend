import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { getPaste } from "../api/pasteApi";

export default function ViewPaste() {
  const { id } = useParams();
  const [paste, setPaste] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    getPaste(id)
      .then((res) => {
        setPaste(res.data.content);
        setError("");
      })
      .catch((err) => {
        setPaste(null);
        setError(err.response?.data?.message || "Paste expired");
      });
  }, [id]);

  if (error) {
    return <h2 style={{ color: "red" }}>{error}</h2>;
  }

  if (!paste) {
    return <p>Loading...</p>;
  }

  return (
    <div className="container">
      <h1>Paste</h1>
      <pre>{paste}</pre>
    </div>
  );
}
