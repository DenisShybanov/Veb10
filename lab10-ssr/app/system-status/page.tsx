import { headers } from "next/headers";

export default async function SystemStatus() {
  const headersList = await headers(); // await
  const userAgent = headersList.get("user-agent");

  const serverTime = new Date().toISOString();

  return (
    <div>
      <h1>System Status</h1>
      <p><b>Server Time:</b> {serverTime}</p>
      <p><b>User Agent:</b> {userAgent}</p>
    </div>
  );
}