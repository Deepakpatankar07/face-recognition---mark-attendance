export default function UserTable({ users }) {
  return (
    <div>
      <h2 className="text-lg font-bold mt-8 mb-2">Registered Users</h2>
      <table className="w-full bg-white text-black border rounded shadow">
        <thead className="bg-blue-600 text-white">
          <tr>
            <th className="p-2">Name</th>
            <th className="p-2">Aadhaar</th>
            <th className="p-2">User ID</th>
          </tr>
        </thead>
        <tbody className="text-center">
          {users.map((u) =>
            <tr key={u._id}>
              <td className="p-2">{u.name}</td>
              <td className="p-2">{u.aadhaar}</td>
              <td className="p-2">{u._id}</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
