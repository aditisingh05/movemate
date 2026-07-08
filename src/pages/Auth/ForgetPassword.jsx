import { useContext, useEffect, useState } from 'react';
import Inputs from '../../components/inputs/Input';
import { API_PATHS } from '../../utils/apiPaths';
import axiosInstance from '../../utils/axiosInstance';
import { validateEmail } from '../../utils/helper';
import { AuthContext } from '../../context/AuthContext';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';

const ForgetPassword = () => {
    const [email, setEmail] = useState(' ');
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');
    const [canFillOtp, setCanFillOtp] = useState(false);
    const [otp, setOtp] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const { getOTP, handleChangePassword } = useContext(AuthContext)
    const [time, setTime] = useState();
    
    const navigate = useNavigate();
    useEffect(() => {
        let timer;
        if (time > 0) {
            timer = setInterval(() => {
                setTime((prev) => prev - 1);
            }, 1000)
        }
        return clearInterval(timer)
    }, [time])
    const handleFirstClick = async (e) => {
        console.log('first')
        try {
            console.log(validateEmail(email.trim()))

            e.preventDefault();
            if (!validateEmail(email.trim())) {
                toast.warn('Invalid Email')
                return;
            } else {
                const response = await getOTP(email);
                if (response.success == false) {
                    setError(response.message);
                    toast.error(response.message)
                    console.log(error, 'error happening fete')
                    return;
                }
                else {
                    setCanFillOtp(true);
                    setTime(120)

                    return;
                }
            }
        } catch (error) {
        }

    };
    const handleOTPVerification = async (e) => {
        console.log('second')
        e.preventDefault();
        try {

            if ((newPassword?.trim())?.length < 8) {
                setError('Password should be of atleast 8 characters');
                toast.warn('Password min 8 characters')
                return;
            }

            else {
                const response = await handleChangePassword({ email: email.trim(), newPassword, code: otp });
                console.log(response);
                if (response.success == true) {
                    toast.success("Password Changed");
                    console.log('Password Changed')
                    navigate('/',{replace:true});
                }
            }

        } catch (error) {
            console.log('Error Occoured in Changing Password');
            return;
        }
    }




    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
            <div className="bg-white p-8 rounded-xl shadow-md w-full max-w-md">
                <h2 className="text-2xl font-semibold mb-6 text-center">Forgot Password?</h2>
                <Inputs
                    label='Email'
                    value={email}
                    onChange={({ target }) => setEmail(target.value)}
                    type='text'
                />
                {!canFillOtp && <button onClick={handleFirstClick} className='btn-primary'>
                    GET OTP
                </button>}

                {canFillOtp && <div>

                    <Inputs value={otp} onChange={({ target }) => setOtp(target.value)} label='OTP' type='Number' />
                    <Inputs value={newPassword} onChange={({ target }) => setNewPassword(target.value)} label='New Password' type='text' />
                    <p className="text-sm text-gray-600">
                        {time > 0 ? `OTP expires in ${time} seconds` : "OTP expired. Please request again."}
                    </p>
                    <button
                        className="btn-primary w-full"
                        onClick={handleOTPVerification}
                        disabled={time === 0}
                    >
                        Verify OTP
                    </button>
                </div>
                }





            </div>
        </div>
    );
};

export default ForgetPassword;
