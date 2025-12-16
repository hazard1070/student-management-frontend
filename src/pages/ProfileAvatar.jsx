import React from 'react';

const ProfileAvatar = ({ src, firstName, lastName, size = 50 }) => {
  return src ? (
    <img 
      src={src} 
      alt={`${firstName} ${lastName}`} 
      className="rounded-full object-cover" 
      style={{ width: size, height: size }}
    />
  ) : (
    <div 
      className="bg-gray-400 rounded-full flex items-center justify-center text-white font-bold" 
      style={{ width: size, height: size }}
    >
      {firstName?.[0] || ''}{lastName?.[0] || ''}
    </div>
  );
};

export default ProfileAvatar;
