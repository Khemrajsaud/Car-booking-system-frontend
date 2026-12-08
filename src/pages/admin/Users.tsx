import { useEffect, useState } from "react";
import { Search, User, Shield } from "lucide-react";
import type { User as UserType } from "@/types";
import { fetchUsers } from "@/features/admin/api";
import { Spinner } from "@/components/ui";

const Users = () => {
  const [users, setUsers] = useState<UserType[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchUsers()
      .then((r) => setUsers(r))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const filtered = users.filter((u) =>
    `${u.name} ${u.email}`.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="bg-surface max-w-5xl mx-auto space-y-5 p-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black tracking-tight text-text">
            Users
          </h1>
          <p className="text-sm mt-1 text-text-muted">
            {users.length} registered users
          </p>
        </div>
        <div className="relative w-full md:w-64">
          <Search
            size={15}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted"
          />
          <input
            type="text"
            placeholder="Search name or email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9 pr-4 py-2.5 rounded-xl border border-border outline-none focus:border-brand-500 text-sm w-full bg-surface"
          />
        </div>
      </div>

      <div className="rounded-2xl border border-border overflow-hidden bg-surface">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b text-xs font-bold uppercase tracking-wider text-text-muted border-border bg-neutral-50">
                <th className="px-5 py-4">User</th>
                <th className="px-5 py-4 hidden md:table-cell">Email</th>
                <th className="px-5 py-4 hidden lg:table-cell">Phone</th>
                <th className="px-5 py-4">Role</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {loading ? (
                <tr>
                  <td colSpan={4} className="py-16 text-center">
                    <Spinner size={28} className="animate-spin text-brand-500 mx-auto" />
                  </td>
                </tr>
              ) : filtered.length === 0 ? (
                <tr>
                  <td
                    colSpan={4}
                    className="py-16 text-center text-sm text-text-muted"
                  >
                    No users found
                  </td>
                </tr>
              ) : (
                filtered.map((user) => (
                  <tr
                    key={user.user_id}
                    className="transition-colors hover:bg-neutral-50"
                  >
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-xl bg-brand-600 flex items-center justify-center shrink-0">
                          <span className="text-white text-sm font-black">
                            {user.name?.charAt(0).toUpperCase()}
                          </span>
                        </div>
                        <p className="text-sm font-bold text-text">
                          {user.name}
                        </p>
                      </div>
                    </td>
                    <td
                      className="px-5 py-3 hidden md:table-cell text-sm text-text-muted"
                    >
                      {user.email}
                    </td>
                    <td
                      className="px-5 py-3 hidden lg:table-cell text-sm text-text-muted"
                    >
                      {user.phone ?? "—"}
                    </td>
                    <td className="px-5 py-3">
                      <span
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-bold ${
                          user.role === "owner" || user.role === "admin"
                            ? "bg-violet-500/10 text-violet-500"
                            : "bg-brand-500/10 text-brand-600"
                        }`}
                      >
                        {user.role === "owner" || user.role === "admin" ? (
                          <Shield size={11} />
                        ) : (
                          <User size={11} />
                        )}
                        {user.role ?? "user"}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Users;
