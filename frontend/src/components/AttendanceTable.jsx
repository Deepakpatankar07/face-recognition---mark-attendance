export default function AttendanceTable({ records }) {
  return (
    <div>
      <h2 className="text-lg font-bold mt-8 mb-2">Attendance Records</h2>
      <table className="w-full bg-white text-black border rounded shadow">
        <thead className="bg-blue-600 text-white">
          <tr>
            <th className="p-2">Name</th>
            <th className="p-2">Timestamp</th>
          </tr>
        </thead>
        <tbody className="text-center">
          {records.map((r) =>
            <tr key={r._id}>
              <td className="p-2">{r.userId?.name || 'Unknown'}</td>
              <td className="p-2">{new Date(r.timestamp).toLocaleString()}</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
