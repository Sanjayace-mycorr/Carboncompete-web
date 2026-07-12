import { useState } from "react"
import Form from "../components/Form"
import * as yup from "yup"
import axios from "axios";
import Swal from "sweetalert2";

const validationSchema = yup.object({
  name: yup
    .string()
    .required("Required"),
  workEmail: yup
    .string()
    .email('Enter a valid email')
    .required("Required"),
  companyName: yup
    .string()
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
    type: 'email',
    id: 'workEmail',
    placeholder: 'Work Email',
    label: 'Work Email'
  },
  {
    type: 'text',
    id: 'companyName',
    placeholder: 'Company Name',
    label: 'Company Name'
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
    label: 'How can we help you?'
  },
]

const WhitePaper = () => {

  const [formData, setFormData] = useState({ name: "", workEmail: "", companyName: "", phoneNo: "", description: "", isActive: true })
  const [status, setStatus] = useState(false)

  const handleSubmit = async (values) => {
    try {
      setStatus(true)
      const response = await axios({
        method: 'post',
        url: 'https://carbonintelservicesmain.azurewebsites.net/api/v1/whitepaper',
        data: values
      });
      setStatus(false)
      if (response.data?.success) {
        Swal.fire({
          position: "center",
          icon: 'success',
          text: "Your request for the whitepaper has been successfully processed.",
          timer: 5000
        });
        setFormData({ name: "", workEmail: "", companyName: "", phoneNo: "", description: "", isActive: true });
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
    <div className=" bg-whitepaper-gradient px-5 pt-28 md:pt-36 pb-5 flex flex-col gap-6 md:px-16 md:gap-10 ">
      <p className=' md:w-9/12 mx-auto text-center text-xl font-semibold md:text-2xl md:font-semibold'>Comprehensive white papers, guides, and reports about carbon accounting.</p>
      <div className=' grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-20 md:items-center'>
        <div className=' bg-white shadow-lg rounded-xl p-5 text-center flex flex-col gap-5 '>
          <p className=''>CarbonCompete Calculation Methodology</p>
          <img src='/images/Wpaper.png' alt='whitepaper' className=" h-96" />
        </div>
        <div className=' flex flex-col gap-5 md:gap-10 md:col-span-2'>
          <p className=' text-base md:text-lg'>Enter your details and get CarbonCompete White Paper</p>
          <Form formDetailsProps={formDetails} validationSchema={validationSchema} initialValues={formData} handleSubmit={handleSubmit} status={status}/>
        </div>
      </div>
    </div>
  )
}

export default WhitePaper
