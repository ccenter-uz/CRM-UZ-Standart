import { notFound } from "next/navigation";

// unknown paths render the localized, nonce-carrying not-found page
const CatchAll = () => notFound();

export default CatchAll;
