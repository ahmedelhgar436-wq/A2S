import type { Metadata } from "next";
export const metadata: Metadata = { title: "My Profile" };
export default function ProfilePage() {
  return (
    <div className="container max-w-lg py-20">
      <h1 className="font-display text-4xl italic">My Profile</h1>
      <form className="mt-8 flex flex-col gap-4">
        <input className="input" placeholder="Full Name" />
        <input className="input" type="email" placeholder="Email" />
        <button type="submit" className="btn-ink w-fit">Save Changes</button>
      </form>
    </div>
  );
}
