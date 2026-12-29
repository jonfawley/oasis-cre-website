import { cookies } from "next/headers";
import { AdminLogin } from "@/components/AdminLogin";
import {
  adminCookieName,
  configuredAdminPassword,
  publishedApp,
  sessionSecret,
  verifySession,
} from "@/lib/admin";
import { labelFor, listInquiries } from "@/lib/inquiries";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Submissions",
  robots: { index: false, follow: false },
};

export default async function SubmissionsPage() {
  const passwordSet = configuredAdminPassword() !== "";
  const localOpen = !publishedApp() && !passwordSet;
  const jar = await cookies();
  const authed = localOpen || verifySession(await sessionSecret(), jar.get(adminCookieName())?.value);

  if (!authed) {
    return (
      <section className="section">
        <div className="wrap" style={{ maxWidth: 520 }}>
          <h1>Submission review</h1>
          <p>This page is for Oasis. Enter the review password to see form submissions.</p>
          <AdminLogin passwordRequired={passwordSet || publishedApp()} />
        </div>
      </section>
    );
  }

  const rows = await listInquiries();

  return (
    <section className="section">
      <div className="wrap">
        <h1>Form submissions</h1>
        <p className="lede">{rows.length} saved {rows.length === 1 ? "request" : "requests"}.</p>
        {rows.length === 0 ? (
          <p>No submissions yet.</p>
        ) : (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Received</th>
                  <th>Form</th>
                  <th>Contact</th>
                  <th>Details</th>
                  <th>Email</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr key={row.id}>
                    <td>{new Date(row.createdAt).toLocaleString("en-US")}</td>
                    <td>{labelFor(row.formType)}</td>
                    <td>
                      {row.name}
                      <br />
                      {row.email}
                      <br />
                      {row.phone}
                    </td>
                    <td>
                      {row.facilityName ? <div>Facility: {row.facilityName}</div> : null}
                      {row.city || row.state ? <div>{[row.city, row.state].filter(Boolean).join(", ")}</div> : null}
                      {row.listingId ? <div>Listing: {row.listingId}</div> : null}
                      {row.markets ? <div>Markets: {row.markets}</div> : null}
                      {row.message ? <div>{row.message}</div> : null}
                    </td>
                    <td>{row.emailStatus}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
}
