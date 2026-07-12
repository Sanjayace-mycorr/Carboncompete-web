import { useState } from "react"
import Form from "../components/Form"
import axios from "axios"
import * as yup from "yup"
import Swal from 'sweetalert2';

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


const Contact = () => {

  const [formData, setFormData] = useState({ name: "", workEmail: "", companyName: "", phoneNo: "", description: "", isActive: true })
  const [status, setStatus] = useState(false)

  const handleSubmit = async (values) => {
    try {
      setStatus(true)
      const response = await axios({
        method: 'post',
        url: 'https://carbonintelservicesmain.azurewebsites.net/api/v1/contact-us',
        data: values
      });
      setStatus(false)
      if (response.data?.success) {
        Swal.fire({
          position: "center",
          icon: 'success',
          text: "Your request is noted, we'll reach you out soon.",
          timer: 5000
        });
        resetData()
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

  const resetData = (value) =>{
    value()
  }

  return (
    <div className="px-5 pt-28 md:pt-36 pb-5 mx-auto flex flex-col gap-10 md:gap-20 md:px-16 bg-whitepaper-gradient">
      <div className=" text-center ">
        <p className=" md:w-9/12 mx-auto text-center text-xl font-semibold md:text-2xl md:font-semibold">How can we help you?</p>
        <p className=" text-base md:text-lg">We always want to hear from you! <br /> Let us know if there is anything that we can help you with. </p>
      </div>
      <div className=' text-center'>
        {/* <p className=" text-base md:text-lg">For further questions, including partnership opportunities, please email <span>info@carboncompete.com</span> or contact using our contact form.</p> */}
        <Form formDetailsProps={formDetails} validationSchema={validationSchema} initialValues={formData} handleSubmit={handleSubmit} resetData={resetData} status={status}/>
    </div>
    </div>
  )
}

export default Contact
