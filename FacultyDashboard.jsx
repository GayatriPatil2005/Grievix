import { useEffect, useState } from 'react';
import api from '../api/axios.js';

export function FacultyDashboard() {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchComplaints = async () => {
      try {
        const response = await api.get('/complaints');
        setComplaints(response.data);
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to fetch complaints');
      } finally {
        setLoading(false);
      }
    };
    fetchComplaints();
  }, []);

  const handleResolve = async (id) => {
    try {
      await api.patch(`/complaints/${id}/resolve`);
      setComplaints(complaints.map(c => c._id === id ? { ...c, status: 'resolved' } : c));
    } catch (err) {
      alert('Failed to resolve complaint');
    }
  };

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div>
      <h1>Faculty Dashboard</h1>
      <ul>
        {complaints.map((complaint) => (
          <li key={complaint._id}>
            <h3>{complaint.title}</h3>
            <p>{complaint.description}</p>
            <p>Status: {complaint.status}</p>
            <p>Student: {complaint.student.name} ({complaint.student.email})</p>
            {complaint.status === 'pending' && (
              <button onClick={() => handleResolve(complaint._id)}>Resolve</button>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
