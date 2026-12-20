"use client";
import { useState } from "react";
import { ReactionButton } from "@/components/dusk/button/reaction-button";

export default function ReactionButtonDemo() {
  const [liked, setLiked] = useState(false);
  return (
    <ReactionButton
      liked={liked}
      count={128 + Number(liked)}
      onChange={setLiked}
    />
  );
}
