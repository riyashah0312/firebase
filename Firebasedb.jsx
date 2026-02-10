import React, { useEffect, useState } from 'react';
import { getDatabase, onValue, ref, push, set, remove, update } from "firebase/database";
import { app } from '../Firebase';

const database = getDatabase(app);

export default function Firebasedb() {
    const [users, setUsers] = useState([]);
    const [form, setForm] = useState({ username: "", email: "" });
    const [editId, setEditId] = useState(null);

    useEffect(() => {
        const usersRef = ref(database, 'users/riya312');
        onValue(usersRef, (snapshot) => {
            const data = snapshot.val();
            if (data) {
                const userList = Object.entries(data).map(([id, value]) => ({
                    id,
                    ...value
                }));
                setUsers(userList);
            } else {
                setUsers([]);
            }
        });
    }, []);

    function handleChange(e) {
        setForm({ ...form, [e.target.name]: e.target.value });
    }

    function sendData() {
        if (editId) {
            update(ref(database, `users/riya312/${editId}`), form)
                .then(() => {
                    setForm({ username: "", email: "" });
                    setEditId(null);
                });
        } else {
            set(push(ref(database, 'users/riya312')), form)
                .then(() => setForm({ username: "", email: "" }));
        }
    }

    function deleteUser(id) {
        remove(ref(database, `users/riya312/${id}`));
    }

    function editUser(user) {
        setForm({ username: user.username, email: user.email });
        setEditId(user.id);
    }

    return (
        <>
            <style>{`
                * {
                    box-sizing: border-box;
                    font-family: 'Inter', sans-serif;
                }

                .granite-bg {
                    min-height: 100vh;
                    background: linear-gradient(145deg, #2b2b2b, #1f1f1f, #3a3a3a);
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    padding: 20px;
                }

                .card {
                    width: 420px;
                    background: rgba(255,255,255,0.08);
                    backdrop-filter: blur(12px);
                    padding: 30px;
                    border-radius: 18px;
                    box-shadow: 0 20px 40px rgba(0,0,0,0.6);
                    color: #fff;
                }

                h1 {
                    text-align: center;
                    margin-bottom: 20px;
                    letter-spacing: 1px;
                }

                input {
                    width: 100%;
                    padding: 12px;
                    margin-bottom: 12px;
                    border-radius: 10px;
                    border: none;
                    outline: none;
                    background: #2e2e2e;
                    color: #fff;
                }

                input::placeholder {
                    color: #aaa;
                }

                .primary-btn {
                    width: 100%;
                    padding: 12px;
                    border-radius: 12px;
                    border: none;
                    background: linear-gradient(135deg, #7a7a7a, #b0b0b0);
                    color: #000;
                    font-weight: 600;
                    cursor: pointer;
                    transition: 0.3s;
                }

                .primary-btn:hover {
                    transform: translateY(-2px);
                }

                h2 {
                    margin-top: 25px;
                }

                ul {
                    list-style: none;
                    padding: 0;
                }

                .user-item {
                    background: rgba(255,255,255,0.1);
                    padding: 12px;
                    border-radius: 14px;
                    margin-bottom: 10px;
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                }

                .user-item p {
                    margin: 4px 0 0;
                    font-size: 13px;
                    color: #ccc;
                }

                .actions button {
                    margin-left: 6px;
                    padding: 6px 10px;
                    border-radius: 8px;
                    border: none;
                    cursor: pointer;
                    font-size: 12px;
                }

                .edit-btn {
                    background: #4caf50;
                    color: #fff;
                }

                .delete-btn {
                    background: #e53935;
                    color: #fff;
                }
            `}</style>

            <div className="granite-bg">
                <div className="card">
                    <h1>Firebase Users</h1>

                    <input
                        type="text"
                        name="username"
                        placeholder="Enter Username"
                        value={form.username}
                        onChange={handleChange}
                    />

                    <input
                        type="email"
                        name="email"
                        placeholder="Enter Email"
                        value={form.email}
                        onChange={handleChange}
                    />

                    <button className="primary-btn" onClick={sendData}>
                        {editId ? "Update User" : "Add User"}
                    </button>

                    <h2>All Users</h2>

                    <ul>
                        {users.map(user => (
                            <li key={user.id} className="user-item">
                                <div>
                                    <strong>{user.username}</strong>
                                    <p>{user.email}</p>
                                </div>
                                <div className="actions">
                                    <button className="edit-btn" onClick={() => editUser(user)}>Edit</button>
                                    <button className="delete-btn" onClick={() => deleteUser(user.id)}>Delete</button>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </>
    );
}