import PermitVerificationView, { type Permit } from "./PermitVerificationView";

export const instant = false;

type Props = { params: Promise<{ permitID: string }> };
const API = (process.env.API_URL ?? "https://ajeerr.qiwa.online").replace(
  /\/+$/,
  "",
);

const PermitIDPage = async ({ params }: Props) => {
  const { permitID } = await params;
  let response: Response;

  try {
    response = await fetch(
      `${API}/api/permits/${encodeURIComponent(permitID)}`,
      { cache: "no-store" },
    );
  } catch {
    return <PermitVerificationView permit={null} error="network" />;
  }

  if (!response.ok) {
    return <PermitVerificationView permit={null} error="not_found" />;
  }

  const permit = (await response.json()) as Permit;
  return <PermitVerificationView permit={permit} error={null} />;
};

export default PermitIDPage;
