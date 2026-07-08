import { motion } from 'framer-motion';
import { useContext, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Container3D from '../../components/Animations/Container3D';
import MovemateBlock from '../../components/Animations/MovemateBlock';
import MovingMoveMate from '../../components/Animations/MovingMoveMate';
import Input from '../../components/inputs/Input';
import AppLayout from '../../components/Layout/AppLayout';
import { AuthContext } from '../../context/AuthContext';
import { API_PATHS } from '../../utils/apiPaths';
import axiosInstance from '../../utils/axiosInstance';
import { validateEmail } from '../../utils/helper';
import { toast } from 'react-toastify';

const Login = ({ page, setPage }) => {
    const [flipped, setFlipped] = useState(false);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [buttonLoading, setButtonLoading] = useState(false); // 👈 Local loading state

    const { user, updateUser } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();

        const trimmedEmail = email.trim();
        const trimmedPassword = password.trim();

        if (!validateEmail(trimmedEmail)) {
            setError('Please enter a valid email address');
            return;
        }

        if (!trimmedPassword) {
            setError('Please enter password');
            return;
        }

        setError('');
        setButtonLoading(true); // 👈 Start loader

        try {
            const response = await axiosInstance.post(API_PATHS.AUTH.LOGIN, {
                email: trimmedEmail,
                password: trimmedPassword,
            });

            if (!response) {
                toast.error('Incorrect Email Or password');
                return;
            }

            const { token } = response.data;

            if (token) {
                localStorage.setItem('token', token);
                updateUser(response?.data);
                navigate('/', { replace: true });
            }
        } catch (error) {
            console.log("Error occurred during login:", error.message);
            toast.error('Invalid Credentials');
            if (error.response?.data?.message) {
                setError(error.response.data.message);
            } else {
                setError('Something went wrong. Please try again.');
            }
        } finally {
            setButtonLoading(false); // 👈 Stop loader
        }
    };

    return (
        <>
        <section  >

            {/* Auto-flipping heading */}
            <motion.div
                animate={{ rotateY: flipped ? 180 : 0 }}
                style={{ transformStyle: 'preserve-3d' }}
                className="relative transition-transform duration-700 flex items-center justify-center h-20 pt-2"
            >
                <MovingMoveMate />
            </motion.div>

            {/* Login Section */}
            <motion.div
                className="flex flex-col-reverse md:flex-row items-center justify-center gap-10 px-6 py-12 bg-gray-50"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
            >
               

                {/* Right: Login Form */}
                {user ? (
                    <div>
                        <MovingMoveMate word="ALREADY " textColor="text-blue-400" />
                        <MovingMoveMate word="LOGGED IN" textColor="text-blue-400" />
                        <Link to="/">Go to home</Link>
                    </div>
                ) : (
                    <div className="w-full max-w-md border-2 border-gray-300 p-6 rounded-xl shadow-[0_-4px_12px_rgba(0,0,0.15,0.15)] bg-slate-200">
                        <h2 className="text-2xl font-bold mb-6 text-center">Login</h2>

                        <div className="mb-4">
                            <Input
                                value={email}
                                onChange={({ target }) => setEmail(target.value)}
                                label="Email Address"
                                placeholder="john@gmail.com"
                                type="text"
                            />
                        </div>

                        <div className="mb-6">
                            <Input
                                value={password}
                                onChange={({ target }) => setPassword(target.value)}
                                placeholder="Min 8 Characters"
                                label="Password"
                                type="password"
                            />
                        </div>

                        <p className="text-[13px] text-slate-800 mt-3">
                            Don't have an account yet?{" "}
                            <button
                                className="font-medium text-primary underline cursor-pointer"
                                onClick={() => setPage("register")}
                                >
                                SignUp
                            </button>
                        </p>

                        {/* 👇 Login Button with Roller */}
                        <button
                            onClick={handleLogin}
                            disabled={buttonLoading}
                            className={`btn btn-primary w-full flex items-center justify-center gap-2 ${
                                buttonLoading ? 'opacity-70 cursor-not-allowed' : ''
                            }`}
                        >
                            {buttonLoading && (
                                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                            )}
                            {buttonLoading ? 'Logging in...' : 'Login'}
                        </button>

                        <Link to="/forget-password" className="text-blue-600 hover:underline block mt-2">
                            Forget Password?? 😭
                        </Link>

                        {error && <p className="text-red-500 mt-4 text-sm">{error}</p>}
                    </div>
                )}
            </motion.div>
                                </section>
        </>
    );
};

export default AppLayout()(Login);
