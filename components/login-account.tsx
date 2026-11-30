import type { Project } from "@/content/projects";

/* The account a visitor can sign into the demo with. Both values print in the
   exact case they were typed — the uppercase mono treatment the tags get would
   turn a password into something that no longer works. */
export function LoginAccount({ login }: { login: NonNullable<Project["login"]> }) {
  return (
    <p className="login-account">
      <span className="login-account-label">Login account</span>
      <code>{login.email}</code>
      <span className="login-account-or" aria-hidden="true">/</span>
      <code>{login.password}</code>
    </p>
  );
}
