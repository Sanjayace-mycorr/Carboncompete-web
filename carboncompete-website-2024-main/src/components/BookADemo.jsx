import { Dialog, Transition } from '@headlessui/react';
import { Fragment, useState } from 'react';
import CloseIcon from '@mui/icons-material/Close';
import Form from "../components/Form"
import * as yup from "yup"
import axios from "axios";
import Swal from 'sweetalert2';

export default function BookADemo({ open, setOpen }) {

  const validationSchema = yup.object({
    name: yup
      .string()
      .required("Required"),
    location: yup
      .string()
      .required("Required"),
    email: yup
      .string()
      .email('Enter a valid email')
      .required("Required"),
    phoneNo: yup
      .string()
      .required("Required")
      .min(10, 'Enter a valid number')
      .max(10, "Enter a valid number"),
    description: yup
      .string()
      .required("Required")
      .max(100, 'Description should be of maximum 100 characters')
  });
  const formDetails = [
    {
      type: 'text',
      id: 'name',
      placeholder: 'Full Name',
      label: 'Full Name'
    },
    {
      type: 'text',
      id: 'location',
      placeholder: 'Location',
      label: 'Location'
    },
    {
      type: 'email',
      id: 'email',
      placeholder: 'Work Email',
      label: 'Work Email'
    },
    {
      type: 'text',
      id: 'phoneNo',
      placeholder: 'Mobile Number',
      label: 'Mobile Number'
    },
    {
      type: 'text',
      id: 'description',
      placeholder: 'Enter Description',
      label: 'Looking For?'
    },
  ]
  const [formData, setFormData] = useState({ name: '', location: '', email: '', phoneNo: '', description: '' });
  const [status, setStatus] = useState(false)

  const handleSubmit = async (values) => {
    try {
      setStatus(true)
      const response = await axios({
        method: 'post',
        url: 'https://carbonintelservicesmain.azurewebsites.net/api/v1/requestdemo',
        data: values
      });
      setStatus(false)
      if (response.data?.success) {
        await Swal.fire({
          position: "center",
          icon: 'success',
          text: "Your request is noted, we'll reach you out soon.",
          timer: 5000
        });
        setOpen(false);
        setFormData({ name: '', location: '', email: '', phoneNo: '', description: '' });
      }
      else {
        Swal.fire({
          position: "center",
          icon: 'error',
          text: "Something Went Wrong.",
          timer: 5000
        });
      }  
    }
    catch (error) {
      console.log(error)
      setStatus(false)
      if(error.response.data.msg.includes("Error")){
        Swal.fire({
          position: "center",
          icon: 'warning',
          text: `${error.response.data.msg.split(": ")[1]}` || "Enter a valid mail",
          timer: 5000
        });
      }
      else{
        Swal.fire({
          position: "center",
          icon: 'error',
          text: "Something Went Wrong.",
          timer: 5000
        });
      }
    }
  }

  return (
    <>
      <Transition appear show={open} as={Fragment}>
        <Dialog as="div" className="relative z-10" onClose={() => setOpen(false)}>
          <div className="fixed inset-0 bg-black/25" aria-hidden="true" />
          <div className="fixed inset-0 overflow-y-auto">
            <div className="flex min-h-full items-center justify-center p-4 text-center">
              <Transition.Child
                as={Fragment}
                enter="ease-out duration-300"
                enterFrom="opacity-0 scale-95"
                enterTo="opacity-100 scale-100"
                leave="ease-in duration-200"
                leaveFrom="opacity-100 scale-100"
                leaveTo="opacity-0 scale-95"
              >
                <Dialog.Panel className="w-full max-w-md lg:max-w-xl transform overflow-hidden rounded-2xl bg-white p-6 text-left align-middle shadow-xl transition-all relative space-y-10 ">
                  <CloseIcon className='absolute right-2 top-2 h-6 w-6 cursor-pointer' onClick={() => setOpen(false)} />
                  <h2>Book a Demo</h2>
                  <Form formDetailsProps={formDetails} validationSchema={validationSchema} initialValues={formData} handleSubmit={handleSubmit} status={status}/>
                </Dialog.Panel>
              </Transition.Child>
            </div>
          </div>
        </Dialog>
      </Transition>
    </>
  );
}
