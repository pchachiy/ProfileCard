import { useState } from "react";
import "./ProfileCard.css";

function ProfileCard({ name: initialName, age: initialAge, email: initialEmail }) {
  const [name, setName] = useState(initialName);
  const [age, setAge] = useState(initialAge);
  const [email, setEmail] = useState(initialEmail);
  const [number, setNumber] = useState(1);

  const Double = () => {
    setNumber(number * 2);
  };

  return (
    <div className="profile-card">
      <h2>Profile Card</h2>

      <div className="info-row">
        <p>Name:</p>
        <input value={name} onChange={(e) => setName(e.target.value)} />
      </div>

      <div className="info-row">
        <p>Age:</p>
        <input value={age} onChange={(e) => setAge(e.target.value)} />
      </div>

      <div className="info-row">
        <p>Email:</p>
        <input value={email} onChange={(e) => setEmail(e.target.value)} />
      </div>

      <h3>{number}</h3>
      <button onClick={Double}>X2</button>
    </div>
  );
}

export default ProfileCard;
