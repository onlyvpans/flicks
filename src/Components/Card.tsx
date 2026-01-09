import { useState } from "react";

interface cardProps {
  title: string;
}

export default function Card({ title }: cardProps) {
  const [hasLiked, setHasLiked] = useState(false);

  return (
    <div className="card">
      <h2>{title}</h2>
      <button onClick={() => setHasLiked(!hasLiked)}>
        {hasLiked ? "💙" : "🤍"}
      </button>
    </div>
  );
}
