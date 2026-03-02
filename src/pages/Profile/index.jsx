import React, { useState } from "react";
import { Link } from "react-router";
import { ROUTES_LINK } from "../../consts";
import "./index.css";

const Profile = () => {
  const [user, setUser] = useState({
    name: "İstifadəçi Adı",
    email: "user@example.com",
    avatar: "https://via.placeholder.com/150",
    bio: "Proqramçı | Dizayner | Texnologiya həvəskarı",
    location: "Bakı, Azərbaycan",
    joinDate: "Yanvar 2026",
  });

  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({ ...user });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setEditData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSave = () => {
    setUser(editData);
    setIsEditing(false);
    alert("Profil yeniləndi!");
  };

  const handleCancel = () => {
    setEditData({ ...user });
    setIsEditing(false);
  };

  return (
    <div className="profile-page">
      <div className="profile-container">
        <div className="profile-header">
          <img src={user.avatar} alt="Avatar" className="profile-avatar" />
          {!isEditing ? (
            <>
              <h1>{user.name}</h1>
              <p className="profile-bio">{user.bio}</p>
            </>
          ) : (
            <>
              <input
                type="text"
                name="name"
                value={editData.name}
                onChange={handleChange}
                className="edit-input"
              />
              <input
                type="text"
                name="bio"
                value={editData.bio}
                onChange={handleChange}
                className="edit-input"
              />
            </>
          )}
        </div>

        <div className="profile-info">
          <div className="info-item">
            <span className="info-label">Email</span>
            {!isEditing ? (
              <span className="info-value">{user.email}</span>
            ) : (
              <input
                type="email"
                name="email"
                value={editData.email}
                onChange={handleChange}
                className="edit-input"
              />
            )}
          </div>
          <div className="info-item">
            <span className="info-label">Yer</span>
            {!isEditing ? (
              <span className="info-value">{user.location}</span>
            ) : (
              <input
                type="text"
                name="location"
                value={editData.location}
                onChange={handleChange}
                className="edit-input"
              />
            )}
          </div>
          <div className="info-item">
            <span className="info-label">Qoşulma tarixi</span>
            <span className="info-value">{user.joinDate}</span>
          </div>
        </div>

        <div className="profile-actions">
          {!isEditing ? (
            <button className="edit-btn" onClick={() => setIsEditing(true)}>
              Profili Redaktə Et
            </button>
          ) : (
            <>
              <button className="save-btn" onClick={handleSave}>
                Yadda Saxla
              </button>
              <button className="cancel-btn" onClick={handleCancel}>
                Ləğv Et
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;
