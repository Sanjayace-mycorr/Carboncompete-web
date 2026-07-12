import { useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import Swal from "sweetalert2";

// Validation schema with Yup
const validationSchema = Yup.object({
  email: Yup.string().email("Invalid email address").required("Email is required"),
});

const Subscribe = () => {
  const formik = useFormik({
    initialValues: {
      email: "",
    },
    validationSchema,
    onSubmit: (values, { resetForm }) => {
      // Here you would typically send the email to your server
      Swal.fire({
        title: 'Success!',
        text: 'Thanks for joining us',
        icon: 'success',
        confirmButtonText: 'Cool',
      });
      resetForm(); // Reset form after submission
    },
  });

  return (
    <div className="text-center flex flex-col gap-10">
      <div className="flex flex-col gap-5">
        <p className="relative text-center text-3xl md:text-4xl font-semibold pt-10 pb-5 mt-5">
          <span className="text-[#00CCC0] inline-block relative">
            <span className="absolute top-[-20px] left-1/2 transform -translate-x-1/2 w-1/2 h-1 bg-green-500"></span>
            Subscribe to our blog
          </span>
        </p>
        <p className="text-lg md:text-xl">
          Join our subscribers list to get the latest news, updates
        </p>
      </div>
      <div className="m-auto md:w-3/5">
        <form onSubmit={formik.handleSubmit} className="flex flex-col gap-2 p-2">
          <div className="flex justify-between align-middle gap-2 md:gap-4">
            <input
              type="email"
              name="email"
              id="email"
              className="w-full rounded-md bg-transparent border-0 ring-0 text-gray-900 placeholder:text-gray-400 sm:text-sm sm:leading-6 focus:outline-none"
              placeholder="Enter your email"
              value={formik.values.email}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            />
            <button
              type="submit"
              className="bg-[#00CCC0] shadow-lg shadow-gray-500 px-3 md:px-8 py-3 rounded-md text-white"
            >
              Subscribe
            </button>
          </div>
          {formik.touched.email && formik.errors.email ? (
            <div className="text-red-500 text-sm mt-2">{formik.errors.email}</div>
          ) : null}
          <hr className="bg-black w-full h-1 rounded-xl mt-3" />
        </form>
      </div>
    </div>
  );
};

export default Subscribe;
