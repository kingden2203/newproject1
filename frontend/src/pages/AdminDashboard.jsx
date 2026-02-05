import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";

export default function AdminDashboard() {
  const { user } = useAuth();
  const [data, setData] = useState([]);

  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/admin/scans/", {
      headers: {
        Authorization: `Bearer ${user.token}`,
      },
    })
      .then(res => res.json())
      .then(setData);
  }, []);

  return (
    <table>
      <thead>
        <tr>
          <th>Student</th>
          <th>Image</th>
          <th>Result</th>
        </tr>
      </thead>
      <tbody>
        {data.map((row, i) => (
          <tr key={i}>
            <td>{row.student}</td>
            <td><img src={row.image} width="80" /></td>
            <td>{row.result?.condition}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
