import { Link } from "react-router-dom";
import styles from "./complaintTable.module.css";

function fmt(iso) {
  return new Date(iso).toLocaleDateString();
}

export function ComplaintTable({ complaints, role, onResolve }) {
  console.log('Role received in ComplaintTable:', role);
  return (
    <div className={styles.wrap}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>Title</th>
            <th>Category</th>
            <th>Priority</th>
            <th>Status</th>
            <th>Created</th>
            <th />
          </tr>
        </thead>
        <tbody>
          {(!complaints || complaints.length === 0) && (
            <tr>
              <td colSpan={6} className={styles.empty}>
                No complaints found.
              </td>
            </tr>
          )}
          {complaints &&
            complaints.map((c) => {
              console.log('Complaint object:', c);
              return (
                <tr key={c._id}>
                <td className={styles.titleCell}>
                  <div className={styles.title}>{c.title}</div>
                  <div className={styles.meta}>ID: {c._id}</div>
                  {role === 'faculty' && c.student && (
                    <div className={styles.meta}>
                      Student: {c.student.name} ({c.student.email})
                    </div>
                  )}
                </td>
                <td>{c.category || 'General'}</td>
                <td>
                  <span className={styles.pill} data-pill={c.priority}>
                    {c.priority || 'Medium'}
                  </span>
                </td>
                <td>
                  <span className={styles.pill} data-pill={c.status}>
                    {c.status}
                  </span>
                </td>
                <td>{fmt(c.createdAt)}</td>
                <td className={styles.actions}>
                  <Link className={styles.link} to={`/complaints/${c._id}`}>
                    View
                  </Link>
                  {role === 'faculty' && c.status === 'pending' && (
                    <button
                      className={styles.resolveBtn}
                      onClick={() => onResolve(c._id)}
                    >
                      Resolve
                    </button>
                  )}
                </td>
              </tr>
              );
            })}
        </tbody>
      </table>
    </div>
  );
}

