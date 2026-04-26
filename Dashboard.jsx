import { useEffect, useState } from 'react';
import api from '../api/axios.js';
import { ComplaintTable } from '../ui/ComplaintTable.jsx';

export function Dashboard() {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const role = localStorage.getItem("role")?.toLowerCase();
  console.log('Role in Dashboard:', role);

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
      <h1>{role === 'faculty' ? 'Faculty Dashboard' : 'Student Dashboard'}</h1>
      <ComplaintTable complaints={complaints} role={role} onResolve={handleResolve} />
    </div>
  );
}
