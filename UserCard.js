import React from 'react';
const UserCard = ({ name, age, bio }) => {
  const cardStyle = {
    border: '1px solid #ccc',
    borderRadius: '8px',
    padding: '16px',
    width: '250px',
    boxShadow: '2px 2px 12px #aaa',
    fontFamily: 'Arial, sans-serif',
  };
  return (
    <div style={cardStyle}>
      <h2>{name}</h2>
      <p>Age: {age}</p>
      <p>{bio}</p>
    </div>
  );
};
export default UserCard;
