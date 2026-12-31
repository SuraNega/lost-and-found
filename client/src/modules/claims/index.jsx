import { useState } from "react";

const currentUserId = 1;
const item = {
  id: 10,
  type: "found",
  title: "Black backpack",
  status: "open",
  userId: 2,
};
const storageKey = `claim-${item.id}-${currentUserId}`;

export default function Claims() {
  const [proof, setProof] = useState("");
  const [error, setError] = useState("");
  const [claim, setClaim] = useState(() =>
    JSON.parse(localStorage.getItem(storageKey)),
  );

  function handleSubmit(event) {
    event.preventDefault();
    if (!proof.trim()) {
      setError("Please write your proof.");
      return;
    }
    setError("");
    const newClaim = {
      id: 1,
      itemId: item.id,
      userId: currentUserId,
      proof: proof.trim(),
      status: "pending",
    };
    localStorage.setItem(storageKey, JSON.stringify(newClaim));
    setClaim(newClaim);
  }

  const canClaim =
    item.type === "found" &&
    item.status === "open" &&
    item.userId !== currentUserId;

  return (
    <div>
      <h2>Claim: {item.title}</h2>
      {claim ? (
        <p>Your claim was sent. Status: {claim.status}</p>
      ) : canClaim ? (
        <form onSubmit={handleSubmit}>
          <label htmlFor="proof">Proof that this item is yours</label>
          <br />
          <textarea
            id="proof"
            rows="4"
            value={proof}
            onChange={(e) => setProof(e.target.value)}
          />
          <br />
          {error && <p style={{ color: "red" }}>{error}</p>}
          <button type="submit">Send claim</button>
        </form>
      ) : (
        <p>You cannot claim this item.</p>
      )}
    </div>
  );
}
