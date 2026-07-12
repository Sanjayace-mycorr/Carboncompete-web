import { useNavigate } from 'react-router-dom';
import { useFormik } from 'formik';
import * as yup from 'yup';
import { useState } from 'react';
import Button from '../components/signup/Button';
import axios from 'axios';
import toast from 'react-hot-toast';
import ToastProvider from '../provider/ToastProvider';

export const Signup = () => {
  const navigate = useNavigate();
  
  const [isLoading, setIsLoading] = useState(false);

  const validationSchema = yup.object({
    userName: yup.string().required('Please enter your name'),
    userEmail: yup.string().required('Please enter your email'),
    userPwd: yup.string().required('Please enter your password'),
    userMobile: yup.string().required('Please enter your mobile number'),
  });

  const formik = useFormik({
    validationSchema,
    initialValues: {
      userName: '',
      userEmail: '',
      userPwd: '',
      userMobile: '',
    },
    onSubmit: async () => {
      try {
        setIsLoading(true);
        const response = await axios.post("http://localhost:8080/api/v1/signup", { ...formik.values, isActive: "true" });
        console.log(response);
        setIsLoading(false);
        toast.success("User Registered Successfully");
        formik.resetForm();
        navigate('/');
      } catch (err) {
        console.log(err);
        formik.resetForm();
        setIsLoading(false);
        toast.error(err?.response?.data?.message || "Internal Server Error");
      }
    },
  });

  return (
    <><ToastProvider /><div
      style={{
        backgroundImage: "url('/images/auth-bg.png')",
        backgroundRepeat: "no-repeat",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        minHeight: '100vh',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      <div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md">
        <div className="flex items-center mb-4 gap-5">
          <img className="w-10 h-15" src="/images/cc-small-logo-main.png" alt="cc_logo" />
          <p className='font-semibold'>Carbon <br /> Compete</p>
        </div>
        <div className="text-lg mb-4">
          Sign up <br />
          to get started with Carbon Compete
        </div>
        <form onSubmit={formik.handleSubmit} className="space-y-4">
          <div>
            <label className="block mb-1">
              Your name
              <input
                type="text"
                name="userName"
                value={formik.values.userName}
                onChange={formik.handleChange}
                className="w-full p-2 border rounded" />
              {formik.touched.userName && formik.errors.userName && (
                <div className="text-red-500 text-sm">{formik.errors.userName}</div>
              )}
            </label>
          </div>
          <div>
            <label className="block mb-1">
              Email address
              <input
                type="email"
                name="userEmail"
                value={formik.values.userEmail}
                onChange={formik.handleChange}
                className="w-full p-2 border rounded" />
              {formik.touched.userEmail && formik.errors.userEmail && (
                <div className="text-red-500 text-sm">{formik.errors.userEmail}</div>
              )}
            </label>
          </div>
          <div>
            <label className="block mb-1">
              Password
              <input
                type="password"
                name="userPwd"
                value={formik.values.userPwd}
                onChange={formik.handleChange}
                className="w-full p-2 border rounded" />
              {formik.touched.userPwd && formik.errors.userPwd && (
                <div className="text-red-500 text-sm">{formik.errors.userPwd}</div>
              )}
            </label>
          </div>
          <div>
            <label className="block mb-1">
              Mobile Number
              <input
                type="text"
                name="userMobile"
                value={formik.values.userMobile}
                onChange={formik.handleChange}
                className="w-full p-2 border rounded" />
              {formik.touched.userMobile && formik.errors.userMobile && (
                <div className="text-red-500 text-sm">{formik.errors.userMobile}</div>
              )}
            </label>
          </div>
          <Button
            className={`w-full p-2 mt-4 text-white rounded ${isLoading ? 'bg-gray-500' : 'bg-teal-600 hover:bg-teal-700'}`}
            handleType="submit"
            isLoading={isLoading}
            text="Register" />
        </form>
      </div>
    </div></>
  );
};
