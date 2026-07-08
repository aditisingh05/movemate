import React, { useContext } from 'react'
import { AuthContext } from '../../context/AuthContext'
import { Navigate } from 'react-router-dom';

const ProtectRoutes = ({children,redirect='/auth'}) => {
    const {user}=useContext(AuthContext);
    if(!user)return <Navigate to={redirect}/>

  return children;
}

export default ProtectRoutes
