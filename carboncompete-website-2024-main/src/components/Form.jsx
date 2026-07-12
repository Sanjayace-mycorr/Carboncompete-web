/* eslint-disable react/prop-types */
import { useEffect } from "react"
import { useState } from "react"
import { Input } from "@material-tailwind/react";
import { Formik } from "formik";

const Form = ({ formDetailsProps, validationSchema, initialValues, handleSubmit, status }) => {

    const [formDetails, setFormDetails] = useState(formDetailsProps)
    const [initialValue, setInitialValue] = useState(initialValues)
    const [validationSchemaa, setValidationSchemaa] = useState(validationSchema)

    useEffect(() => {
        setFormDetails(formDetailsProps)
        setInitialValue(initialValues)
        setValidationSchemaa(validationSchema)
    }, [formDetailsProps, initialValues, validationSchema])

    return (
        <div>
            <Formik
                initialValues={initialValue}
                validationSchema={validationSchemaa}
                onSubmit={(values, { resetForm }) => {
                    handleSubmit(values);
                    resetForm()
                }}
            >
                {({
                    values,
                    errors,
                    touched,
                    handleChange,
                    handleBlur,
                    handleSubmit,
                }) => (
                    <form onSubmit={handleSubmit} className=" flex flex-col gap-10 md:grid md:grid-cols-2 md:gap-10">
                        {
                            formDetails.map((details, index) => {
                                return (
                                    <div key={index} className={`${index === formDetails.length - 1 ? "md:col-span-2" : ""}`}>
                                        <Input
                                            variant="standard"
                                            color="teal"
                                            id={details?.id}
                                            name={details?.id}
                                            label={details?.label}
                                            placeholder={details?.placeholder}
                                            type={details?.type}
                                            value={values[details?.id] ? values[details?.id] : ""}
                                            onChange={handleChange}
                                            onBlur={handleBlur}
                                            error={errors[details?.id] && touched[details?.id] && errors[details?.id]}
                                        />

                                    </div>
                                )
                            })
                        }
                        <button
                            // variant="outlined"
                            type="submit"
                            className={` border-primary rounded-lg w-full md:w-9/12 ml-auto col-start-2 group relative inline-block overflow-hidden border px-8 py-3 focus:outline-none ${status ? "cursor-not-allowed bg-gray-100" : "cursor-pointer"}`}
                            disabled={status}
                            onSubmit={handleSubmit}
                        >
                            <span className={`absolute inset-y-0 left-0 w-[0px] bg-primary transition-all group-hover:w-full group-active:bg-primary ${status ? "hidden" : "block"}`} />
                            <span className={`relative text-base font-semibold transition-colors text-primary ${status ? "" : "group-hover:text-white"}`}>
                                { status ? "Submitting..." : "Submit"}
                            </span>
                        </button>
                    </form>
                )}
            </Formik>
        </div>
    )
}

export default Form