import { useState } from "react";
import { createPaste } from "../api/pasteApi";

export default function CreatePaste() {
  const [content, setContent] = useState("");
  const [views, setViews] = useState("");
  const [expiry, setExpiry] = useState(""); // ✅ NEW
  const [link, setLink] = useState("");

  const handleSubmit = async () => {
    const payload = {
      content,
      maxViews: views !== "" ? parseInt(views, 10) : null,
      expiresInMinutes: expiry !== "" ? parseInt(expiry, 10) : null, // ✅ KEY AS REQUESTED
    };

    console.log("FRONTEND PAYLOAD", payload);

    try {
      const res = await createPaste(payload);
      setLink(`http://localhost:5173/paste/${res.data.pasteId}`);
    } catch (err) {
      alert("Error creating paste");
    }
  };

  return (
    <div className="container">
      <h1>Create Paste</h1>

      <textarea
        placeholder="Paste your text here..."
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />

      <input
        type="number"
        placeholder="View limit"
        value={views}
        onChange={(e) => setViews(e.target.value)}
      />

      <input
        type="number"
        placeholder="Expire in minutes"
        value={expiry}
        onChange={(e) => setExpiry(e.target.value)}
      />

      <button onClick={handleSubmit}>Create</button>

      {link && (
        <p>
          Share link: <a href={link}>{link}</a>
        </p>
      )}
    </div>
  );
}
