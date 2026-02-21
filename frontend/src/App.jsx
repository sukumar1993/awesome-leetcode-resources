import { useEffect, useMemo, useState } from 'react';

const emptyForm = {
  companyName: '',
  contactPerson: '',
  email: '',
  location: ''
};

const apiBaseUrl = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8080';

export default function App() {
  const [employers, setEmployers] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const endpoint = useMemo(() => `${apiBaseUrl}/api/employers`, []);

  const fetchEmployers = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await fetch(endpoint);
      if (!response.ok) {
        throw new Error('Failed to fetch employers');
      }
      const data = await response.json();
      setEmployers(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEmployers();
  }, []);

  const updateFormValue = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const resetForm = () => {
    setForm(emptyForm);
    setEditingId(null);
  };

  const saveEmployer = async (event) => {
    event.preventDefault();
    const method = editingId ? 'PUT' : 'POST';
    const url = editingId ? `${endpoint}/${editingId}` : endpoint;

    try {
      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(form)
      });

      if (!response.ok) {
        throw new Error('Could not save employer');
      }

      await fetchEmployers();
      resetForm();
    } catch (err) {
      setError(err.message);
    }
  };

  const deleteEmployer = async (id) => {
    try {
      const response = await fetch(`${endpoint}/${id}`, { method: 'DELETE' });
      if (!response.ok) {
        throw new Error('Could not delete employer');
      }
      await fetchEmployers();
    } catch (err) {
      setError(err.message);
    }
  };

  const startEditing = (employer) => {
    setEditingId(employer.id);
    setForm({
      companyName: employer.companyName,
      contactPerson: employer.contactPerson,
      email: employer.email,
      location: employer.location
    });
  };

  return (
    <main className="container">
      <h1>Employer Management Portal</h1>
      <p className="subtext">Spring Boot API + React SPA (AWS deploy-ready)</p>

      <section className="card">
        <h2>{editingId ? 'Edit Employer' : 'Add Employer'}</h2>
        <form onSubmit={saveEmployer} className="form-grid">
          <input
            type="text"
            placeholder="Company name"
            value={form.companyName}
            onChange={(e) => updateFormValue('companyName', e.target.value)}
            required
          />
          <input
            type="text"
            placeholder="Contact person"
            value={form.contactPerson}
            onChange={(e) => updateFormValue('contactPerson', e.target.value)}
            required
          />
          <input
            type="email"
            placeholder="Email"
            value={form.email}
            onChange={(e) => updateFormValue('email', e.target.value)}
            required
          />
          <input
            type="text"
            placeholder="Location"
            value={form.location}
            onChange={(e) => updateFormValue('location', e.target.value)}
            required
          />
          <div className="form-actions">
            <button type="submit">{editingId ? 'Update' : 'Create'}</button>
            {editingId && (
              <button type="button" className="secondary" onClick={resetForm}>
                Cancel
              </button>
            )}
          </div>
        </form>
      </section>

      <section className="card">
        <h2>Employers</h2>
        {loading && <p>Loading...</p>}
        {error && <p className="error">{error}</p>}
        {!loading && employers.length === 0 && <p>No employers found.</p>}
        {employers.length > 0 && (
          <table>
            <thead>
              <tr>
                <th>Company</th>
                <th>Contact</th>
                <th>Email</th>
                <th>Location</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {employers.map((employer) => (
                <tr key={employer.id}>
                  <td>{employer.companyName}</td>
                  <td>{employer.contactPerson}</td>
                  <td>{employer.email}</td>
                  <td>{employer.location}</td>
                  <td>
                    <button onClick={() => startEditing(employer)}>Edit</button>
                    <button className="danger" onClick={() => deleteEmployer(employer.id)}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>
    </main>
  );
}
