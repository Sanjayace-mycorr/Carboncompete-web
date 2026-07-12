import { useNavigate } from "react-router-dom";
import {Link} from "react-scroll"

const OurTeam = () => {
    const navigate = useNavigate()
    const team = [
        {
            avatar: "/images/team-2.png",
            name: "Sunder Kannan",
            title: "Founder & CEO",
            desc: "Lorem Ipsum is simply dummy text of the printing and typesettin industry.",
            linkedin: "https://www.linkedin.com/in/sundar-kannan-494b072/",
            twitter: "https://twitter.com/SundarTheWonder",
            github: "javascript:void(0)"
        },
        // {
        //     avatar: "/images/team-1.png",
        //     name: "Augusto Piazza",
        //     title: "Co-Founder & CFO",
        //     desc: "Lorem Ipsum is simply dummy text of the printing and typesettin industry.",
        //     linkedin: "https://www.linkedin.com/in/augusto-piazza-7892052b/",
        //     twitter: "https://twitter.com/ap1212",
        //     github: "javascript:void(0)"
        // },
        // {
        //     avatar: "/images/team-3.png",
        //     name: "Jai Vishwakarma",
        //     title: "CTO",
        //     desc: "Lorem Ipsum is simply dummy text of the printing and typesettin industry.",
        //     linkedin: "https://www.linkedin.com/in/vishwakarmajs/",
        //     github: "javascript:void(0)"
        // },
        // {
        //     avatar: "",
        //     name: "Join Our Team",
        //     title: "You",
        //     desc: "Lorem Ipsum is simply dummy text of the printing and typesettin industry.",
        // },
    ]

    return (
        <section className="py-14">
            <div className="space-y-20">
                
                <div className="mt-12 grid grid-cols-6 lg:grid-cols-12 gap-10 items-center ">
                    <h2 className="col-span-6 lg:col-span-3 text-gray-800 text-start text-[40px] font-[400] flex flex-col items-start justify-start" style={{lineHeight:1.3}}>
                        With <br/> Passion,<span className="font-bold ">Heart <br className=" hidden md:block"/> & Soul</span>
                    </h2>
                    <ul className="col-span-6 lg:col-span-9 grid gap-8 sm:grid-cols-2 md:grid-cols-4">
                        {
                            team.map((item, idx) => (
                                <li key={idx}>
                                    <div className="w-full h-60 sm:h-52 md:h-56">
                                        {item?.avatar ?
                                        <img
                                            src={item.avatar}
                                            className="w-full h-full object-cover object-center shadow-md rounded-xl"
                                            alt="" 
                                            />
                                            :
                                            <div className="w-full h-full bg-primary flex items-center justify-center rounded-xl text-center cursor-pointer" onClick={()=>{
                                                navigate("/contact")}}>
                                                <h1 className="text-white text-5xl">?</h1>
                                            </div>
                                        }
                                    </div>
                                    <div className="mt-4">
                                        <h4 className="text-lg text-gray-700 font-semibold">{item.name}</h4>
                                        <p className="text-primary">{item.title}</p>
                                        <div className="mt-3 flex gap-4 text-gray-400">
                                            {item?.twitter && <a href={item.twitter} target="_blank">
                                                <svg className="w-5 h-5 duration-150 hover:text-gray-500" fill="currentColor" viewBox="0 0 48 48"><g clip-path="url(#clip0_17_80)"><path fill="currentColor" d="M15.1 43.5c18.11 0 28.017-15.006 28.017-28.016 0-.422-.01-.853-.029-1.275A19.998 19.998 0 0048 9.11c-1.795.798-3.7 1.32-5.652 1.546a9.9 9.9 0 004.33-5.445 19.794 19.794 0 01-6.251 2.39 9.86 9.86 0 00-16.788 8.979A27.97 27.97 0 013.346 6.299 9.859 9.859 0 006.393 19.44a9.86 9.86 0 01-4.462-1.228v.122a9.844 9.844 0 007.901 9.656 9.788 9.788 0 01-4.442.169 9.867 9.867 0 009.195 6.843A19.75 19.75 0 010 39.078 27.937 27.937 0 0015.1 43.5z" /></g><defs><clipPath id="clip0_17_80"><path fill="currentColor" d="M0 0h48v48H0z" /></clipPath></defs></svg>
                                            </a>}
                                            {item?.linkedin && <a href={item.linkedin} target="_blank">
                                                <svg className="w-5 h-5 duration-150 hover:text-gray-500" fill="none" viewBox="0 0 48 48"><g clip-path="url(#clip0_17_68)"><path fill="currentColor" d="M44.447 0H3.544C1.584 0 0 1.547 0 3.46V44.53C0 46.444 1.584 48 3.544 48h40.903C46.407 48 48 46.444 48 44.54V3.46C48 1.546 46.406 0 44.447 0zM14.24 40.903H7.116V17.991h7.125v22.912zM10.678 14.87a4.127 4.127 0 01-4.134-4.125 4.127 4.127 0 014.134-4.125 4.125 4.125 0 010 8.25zm30.225 26.034h-7.115V29.766c0-2.653-.047-6.075-3.704-6.075-3.703 0-4.265 2.896-4.265 5.887v11.325h-7.107V17.991h6.826v3.13h.093c.947-1.8 3.272-3.702 6.731-3.702 7.21 0 8.541 4.744 8.541 10.912v12.572z" /></g><defs><clipPath id="clip0_17_68"><path fill="currentColor" d="M0 0h48v48H0z" /></clipPath></defs></svg>
                                            </a>}
                                        </div>
                                    </div>
                                </li>
                            ))
                        }
                    </ul>
                </div>
                <div className="grid grid-cols-6 lg:grid-cols-12 w-full gap-10">
                    <div className="col-span-6">
                    <Link
                                to="targetElementBodyTop"
                                spy={true} smooth={true} offset={-70} duration={500}>
                        <button className=" btn-primary max-w-[180px] bg-custom-gradient" onClick={()=>{
                            navigate("/contact")}}>Contact us</button>
                    </Link>
                    </div>
                    <div className="flex  ">
                        <div className="flex space-y-10 lg:space-y-0 lg:space-x-10 flex-col md:flex-row">
                            <div>
                                <h4 className="text-primary text-[16px] font-[400]">Call us</h4>
                                <h5 className=" text-[16px] font-[300]">8088962705</h5>
                            </div>
                            <div>
                                <h4 className="text-primary text-[16px] font-[400]">Mail us</h4>
                                <h5 className=" text-[16px] font-[300]">info@carboncompete.com</h5>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default OurTeam;