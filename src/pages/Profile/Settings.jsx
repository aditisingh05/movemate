import React, { useContext, useState } from 'react';
import Input from '../../components/inputs/Input';
import { AuthContext } from '../../context/AuthContext';
import { toast } from 'react-toastify';

const Settings = () => {
  const { user, clearUser,handleChangePasswordWithUser} = useContext(AuthContext); // Assume logout exists
  const [phoneNo, setPhoneNo] = useState(user?.phoneNo || '');
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const handleLogout = () => {
    // Call logout function if available, or clear token and reload
    clearUser()
  };
  const handleChangePassword =async(e)=>{
    e.preventDefault();
    try{

      const response = await  handleChangePasswordWithUser({oldPassword,newPassword});
      if(response.success){
        toast.success(response.message);
        console.log("bsdhabhcbscbdshavbfsbkh")
        setOldPassword('');
        setNewPassword('');
      }
      else{
        toast.warn(response.message);
        setOldPassword('');
        setNewPassword('');
      }
    }catch(error){
      toast.error('Some Error Occured in changing password');
      console.log("Error occured in Changing Password ");
    }

  }

  return (
    <div className="p-6">
      <h2 className="text-4xl font-light mb-8 border-b pb-2">Settings</h2>

      <div className="max-w-md space-y-6">
        <Input
          label="Change Phone Number"
          value={phoneNo}
          onChange={({ target }) => setPhoneNo(target.value)}
          placeholder="Enter your new phone number"
        />

        {/* Save Button Placeholder (can be wired to API later) */}
      <div>
      <h1 className='underline text-2xl '> Change Password </h1>
       <div className='flex flex-col'>
        <div>
          <h1>Enter Your Current Password</h1>
        <Input type="password"value={oldPassword} onChange={(e)=>{setOldPassword(e.target.value)}}  />

        </div>
        <div>
          <h1>Enter Your Current Password</h1>
        <Input type="password" value={oldPassword} onChange={(e)=>{setNewPassword(e.target.value)}}  />
        </div>
       </div>
      </div>


        <button onClick={handleChangePassword} className="bg-black text-white px-4 py-2 rounded-full hover:bg-gray-900 transition">
          Change Password 
        </button>
      </div>



      <div className="flex justify-end mt-24">
        <button
          onClick={handleLogout}
          className="bg-red-100 text-red-600 px-6 py-2 rounded-full font-semibold hover:bg-red-200 transition"
        >
          Log Out
        </button>
      </div>
    </div>
  );
};

export default Settings;
