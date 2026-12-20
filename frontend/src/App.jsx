import { useEffect, useState } from 'react';
import './App.css';

function App() {
    const [students, setStudents] = useState([]);
    const [form, setForm] = useState({
        name: '',
        email: '',
        class: '',
        stream: ''
    });
    const [editId, setEditId] = useState(null);
    const [search, setSearch] = useState('');
    const [message, setMessage] = useState('');

    const API = 'http://localhost:5000/api/students';

    const loadStudents = async () => {
        try {
            const response = await fetch(API);
            const data = await response.json();
            setStudents(data);
        } catch (error) {
            setMessage('Cannot connect to backend');
        }
    };

    useEffect(() => {
        loadStudents();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const url = editId
                ? `${API}/update/${editId}`
                : `${API}/add`;

            const response = await fetch(url, {
                method: editId ? 'PUT' : 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(form)
            });

            const data = await response.json();

            if (!response.ok) {
                setMessage(data.message);
                return;
            }

            setMessage(data.message);
            setForm({ name: '', email: '', class: '', stream: '' });
            setEditId(null);
            loadStudents();
        } catch (error) {
            setMessage('Something went wrong');
        }
    };

    const deleteStudent = async (id) => {
        if (!window.confirm('Delete this student?')) return;

        const response = await fetch(`${API}/delete/${id}`, {
            method: 'DELETE'
        });

        const data = await response.json();
        setMessage(data.message);
        loadStudents();
    };

    const editStudent = (student) => {
        setForm({
            name: student.name,
            email: student.email,
            class: student.class,
            stream: student.stream
        });
        setEditId(student.id);
    };

    const filteredStudents = students.filter((student) =>
        `${student.name} ${student.email} ${student.class} ${student.stream}`
            .toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="container">
            <h1>Student Career Exploration Dashboard</h1>
            <p>Manage student records easily</p>

            <div className="stats">
                <h2>Total Students: {students.length}</h2>
            </div>

            <h2>{editId ? 'Update Student' : 'Add New Student'}</h2>

            <form onSubmit={handleSubmit}>
                <input placeholder="Student Name" value={form.name}
                    onChange={e => setForm({...form, name: e.target.value})} required />

                <input type="email" placeholder="Email Address" value={form.email}
                    onChange={e => setForm({...form, email: e.target.value})} required />

                <input placeholder="Class" value={form.class}
                    onChange={e => setForm({...form, class: e.target.value})} required />

                <input placeholder="Stream" value={form.stream}
                    onChange={e => setForm({...form, stream: e.target.value})} required />

                <button type="submit">{editId ? 'Update Student' : 'Add Student'}</button>

                {editId && <button type="button" onClick={() => {
                    setEditId(null);
                    setForm({name:'', email:'', class:'', stream:''});
                }}>Cancel</button>}
            </form>

            <p>{message}</p>

            <h2>Student Records</h2>

            <input placeholder="Search students..." value={search}
                onChange={e => setSearch(e.target.value)} />

            <table>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Class</th>
                        <th>Stream</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {filteredStudents.map(student => (
                        <tr key={student.id}>
                            <td>{student.id}</td>
                            <td>{student.name}</td>
                            <td>{student.email}</td>
                            <td>{student.class}</td>
                            <td>{student.stream}</td>
                            <td>
                                <button onClick={() => editStudent(student)}>Edit</button>
                                <button onClick={() => deleteStudent(student.id)}>Delete</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default App;