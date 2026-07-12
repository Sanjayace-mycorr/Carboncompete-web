import { Fragment, useState } from "react";
import Form from "./Form";
import axios from "axios";
import * as yup from "yup";
import Swal from "sweetalert2";
import { Dialog, Transition } from "@headlessui/react";
import CloseIcon from '@mui/icons-material/Close';

const validationSchema = yup.object({
  name: yup.string().required("Required"),
  workEmail: yup.string().email("Enter a valid email").required("Required"),
  companyName: yup.string().required("Required"),
  phoneNo: yup
    .string()
    .required("Required")
    .min(10, "Enter a valid number")
    .max(10, "Enter a valid number"),
  description: yup
    .string()
    .required("Required")
    .max(100, "Description should be of maximum 100 characters"),
});

const formDetails = [
  { type: "text", id: "name", placeholder: "Full Name", label: "Full Name" },
  { type: "email", id: "workEmail", placeholder: "Work Email", label: "Work Email" },
  { type: "text", id: "companyName", placeholder: "Company Name", label: "Company Name" },
  { type: "text", id: "phoneNo", placeholder: "Mobile Number", label: "Mobile Number" },
  { type: "text", id: "description", placeholder: "Enter Description", label: "How can we help you?" },
];

export default function ReachOut({ open, setOpen }) {
  const [formData, setFormData] = useState({
    name: "",
    workEmail: "",
    companyName: "",
    phoneNo: "",
    description: "",
    isActive: true,
  });
  const [status, setStatus] = useState(false);

  const handleSubmit = async (values) => {
    try {
      setStatus(true);
      const response = await axios.post("https://carbonintelservicesmain.azurewebsites.net/api/v1/contact-us", values);
      setStatus(false);
      if (response.data?.success) {
        Swal.fire({
          position: "center",
          icon: "success",
          text: "Your request is noted, we'll reach you out soon.",
          timer: 5000,
        });
        resetData();
      } else {
        Swal.fire({
          position: "center",
          icon: "error",
          text: "Something Went Wrong.",
          timer: 5000,
        });
      }
    } catch (error) {
      setStatus(false);
      Swal.fire({
        position: "center",
        icon: error.response?.data?.msg.includes("Error") ? "warning" : "error",
        text: error.response?.data?.msg || "Something Went Wrong.",
        timer: 5000,
      });
    }
  };

  const resetData = () => {
    setFormData({
      name: "",
      workEmail: "",
      companyName: "",
      phoneNo: "",
      description: "",
      isActive: true,
    });
  };

  return (
    <Transition appear show={open} as={Fragment}>
      <Dialog as="div" className="relative z-10" onClose={() => setOpen(false)}>
        <div className="fixed inset-0 bg-black/30" aria-hidden="true" />
        <div className="fixed inset-0 flex items-center justify-center p-4">
          <Dialog.Panel className="mx-auto max-w-lg bg-white p-6 rounded-lg shadow-lg">
          <CloseIcon className='absolute right-2 top-2 h-6 w-6 cursor-pointer' onClick={() => setOpen(false)} />
            <div className="text-center">
              <p className="text-xl font-semibold md:text-2xl">How can we help you?</p>
              <p className="text-base md:text-lg">
               Let us know if there is anything that we can help you with.
              </p>
            </div>
            <div className="mt-4">
              <Form
                formDetailsProps={formDetails}
                validationSchema={validationSchema}
                initialValues={formData}
                handleSubmit={handleSubmit}
                resetData={resetData}
                status={status}
              />
            </div>
          </Dialog.Panel>
        </div>
      </Dialog>
    </Transition>
  );
}
