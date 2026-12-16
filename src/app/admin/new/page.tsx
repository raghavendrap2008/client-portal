import { SubmitButton } from "@/components/craft";
import { createProject } from "../actions";

export default function NewProject() {
  return (
    <main className="wrap flex max-w-xl flex-col gap-6 py-8">
      <div>
        <h1 className="font-display text-4xl font-semibold tracking-tight">New project</h1>
        <p className="mt-2 text-muted">The client signs in with this email and sees their project straight away. Their checklist is created for you.</p>
      </div>
      <form action={createProject} className="card flex flex-col gap-4">
        <Field name="client_name" label="Client's name" />
        <Field name="business" label="Business name" />
        <Field name="client_email" label="Client's email (they sign in with it)" type="email" />
        <Field name="site_url" label="Website link (optional)" required={false} />
        <SubmitButton className="btn-primary h-12" done="Created">Create project</SubmitButton>
      </form>
    </main>
  );
}

function Field({ name, label, type = "text", required = true }: { name: string; label: string; type?: string; required?: boolean }) {
  return (
    <label className="flex flex-col gap-1 text-sm font-medium">
      {label}
      <input name={name} type={type} required={required} className="input h-11 font-normal" />
    </label>
  );
}
