import React from 'react'

const Features = () => {
    const featureItems = [
        {
          id: 1,
          title: "Fast Performance",
          description: "Enjoy lightning-fast performance with our optimized platform that ensures quick loading times and smooth interactions.",
          iconName: "speed"
        },
        {
          id: 2,
          title: "Secure Data",
          description: "Your data's security is our top priority. We employ the latest encryption and security protocols to keep your information safe.",
          iconName: "security"
        },
        {
          id: 3,
          title: "User-Friendly Interface",
          description: "Our platform is designed with the user in mind, offering an intuitive interface that makes navigation and operation a breeze.",
          iconName: "user-friendly"
        },
        {
          id: 4,
          title: "24/7 Support",
          description: "We're here for you around the clock. Our dedicated support team is available 24/7 to help with any questions or issues.",
          iconName: "support"
        },
        {
          id: 5,
          title: "Cloud Integration",
          description: "Seamlessly integrate with a variety of cloud services, allowing for easy data storage, access, and collaboration no matter where you are.",
          iconName: "cloud"
        }
      ];
      
  return (
    <div>
      <h2 className="px-4 py-16 mx-auto sm:max-w-xl md:max-w-full lg:max-w-screen-xl md:px-24 lg:px-8 lg:py-20">
        Our Features
      </h2>
      
    </div>
  )
}

export default Features
