import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { ToastContainer } from 'react-toastify'
import ScrollToTop from "./components/Animations/ScrollToTop"
import AuthProvider, { AuthContext } from "./context/AuthContext"
import LuggageContextFile from './context/LuggageContextFile'
import TravelContextFile from './context/TravelContextFile'
import About from "./pages/About/About"
import LoginSignupFlip from './pages/Auth/LoginSignupFlip'
import Contact from "./pages/Contact/Contact"
import PostProduct from "./pages/Forms/PostProduct"
import SearchProduct from "./pages/Forms/SearchProduct"
import VerifyTravel from "./pages/Forms/VerifyTravel"
import Home from "./pages/Home/Home"
import NotFound from "./pages/NotFound"
import Profile from "./pages/Profile/Profile"
import PaymentContextFile from './context/PaymentContextFile'
import ProtectRoutes from './pages/Auth/ProtectRoutes'
import ForgetPassword from './pages/Auth/ForgetPassword'
import { useContext } from 'react'
import LoadingPage from './components/Layout/Loading'
function App() {

  const {loading}=useContext(AuthContext);
  
  if(loading)return <LoadingPage/>

  return (
    <>
      {/* <AuthProvider> */}
        <LuggageContextFile>
          <TravelContextFile>
          <PaymentContextFile>

            <BrowserRouter>
              <ScrollToTop />
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path='/about' element={<About />} />
                <Route path='/search' element={<SearchProduct />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/product-service" element={<PostProduct />} />
                
                <Route path="/travel-services" element={<VerifyTravel />} />
                <Route path="/auth" element={<LoginSignupFlip />} />
                <Route path="/profile" element={
                  <ProtectRoutes >
                    <Profile/>
                  </ProtectRoutes>
                } />
                <Route path='/forget-password' element={<ForgetPassword/>}/>
                <Route path="*" element={<NotFound />} />
              </Routes>
            </BrowserRouter>
          </PaymentContextFile>
          </TravelContextFile>
        </LuggageContextFile>
      {/* </AuthProvider> */}
      <ToastContainer />
    </>

  )
}

export default App
