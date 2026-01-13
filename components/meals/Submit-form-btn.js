"use client";

import { useFormStatus } from "react-dom";

function SubmitFormBtn() {
  const { pending } = useFormStatus();
  return <button type="submit">{pending ? "Sharing..." : "Share meal"}</button>;
}

export default SubmitFormBtn;
