import DisputeClient from "./DisputeClient";

export function generateStaticParams() {
  const codes: Array<{ code: string }> = [];
  for (let i = 1001; i <= 1025; i++) {
    codes.push({ code: `PD-${i}` });
  }
  return codes;
}

export default function DisputePage({ params }: { params: Promise<{ code: string }> }) {
  return <DisputeClient params={params} />;
}
