import { useState } from 'react';
import { BlogCard } from './BlogCard';

const Contribution = () => {
  const [openDrawerIndex, setOpenDrawerIndex] = useState(null);

  // Function to toggle the drawer open/close
  const toggleDrawer = (index) => {
    setOpenDrawerIndex(openDrawerIndex === index ? null : index);
  };

  const contributions = [
    {
      id: 1,
      textColor: '#4A7740',
      title: "Building and promoting sustainable industrialization",
      image: "/images/Blog2.png",
      desc: "The plan involves developing innovative tools to regulate industries and promote sustainability through informed use. Key components include implementing data analytics and monitoring systems for real-time assessment of environmental impact, streamlining Environmental Impact Assessments (EIAs), creating digital platforms for industry-wide information sharing on best practices, and utilizing blockchain for transparent supply chain management. The overarching goal is to empower regulatory bodies, businesses, and stakeholders with the tools needed to enforce and adopt sustainable practices, fostering a collaborative and transparent approach towards industry sustainability.",
    },
    {
      id: 2,
      textColor: '#BF8D2C',
      title: "Establish sustainable consumption and production patterns",
      image: "/images/Blog1.png",
      desc: "How to achieve sustainable management and rational use of natural resources? How can we reduce food losses throughout the production and supply chain or have rational use of chemicals or reduce waste throughout their life cycle? Our objective is to have producers adopt sustainable development practices by including information related to energy expenditure and greenhouse gas emissions per product or service delivered. Our ultimate goal is to allow every individual to know their impact based on their activity.",
    },
    {
      id: 3,
      textColor: '#F26A2E',
      title: "Building resilient infrastructure and promoting sustainable industrialization",
      image: "/images/Blog3.png",
      desc: "Improving the energy efficiency of industrial tools through the provision of reliable consumption data is crucial for sustainable and responsible industrial practices. This approach involves leveraging accurate and real-time data to make informed decisions about energy usage. Access to consumption data empowers industries to identify inefficiencies, optimize resource allocation, and implement targeted measures to reduce energy consumption. It also facilitates compliance with regulatory requirements, supports informed investment decisions in energy-efficient technologies, and fosters a culture of continuous improvement.",
    },
    {
      id: 4,
      textColor: '#E5AF00',
      title: "Guarantee access to reliable, sustainable and modern energy services",
      image: "/images/13.png",
      desc: "Ensuring universal access to reliable, sustainable, and modern energy services is a fundamental step towards achieving global climate goals and promoting sustainable development. This entails providing clean and affordable energy to all, particularly in underserved and remote areas where energy access is limited or non-existent. Sustainable energy access not only improves quality of life by powering homes, schools, and hospitals but also fosters economic growth by enabling local businesses and industries to thrive.",
    }
  ];

  return (
    <div className='py-16 mx-auto container lg:py-20 px-4'>
      <h2 className='text-primary text-xl md:text-2xl font-semibold mb-8'>
        Contribution to the United Nation Goals On Sustainable Development
      </h2>
      <div className="grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-7 flex">
          <BlogCard card={contributions[0]} key={contributions[0].id} toggleDrawer={() => toggleDrawer(0)} isDrawerOpen={openDrawerIndex === 0} />
        </div>
        <div className="lg:col-span-5 flex">
          <BlogCard card={contributions[1]} key={contributions[1].id} toggleDrawer={() => toggleDrawer(1)} isDrawerOpen={openDrawerIndex === 1} />
        </div>
        <div className="lg:col-span-5 flex">
          <BlogCard card={contributions[2]} key={contributions[2].id} toggleDrawer={() => toggleDrawer(2)} isDrawerOpen={openDrawerIndex === 2} />
        </div>
        <div className="lg:col-span-7 flex">
          <BlogCard card={contributions[3]} key={contributions[3].id} toggleDrawer={() => toggleDrawer(3)} isDrawerOpen={openDrawerIndex === 3} />
        </div>
      </div>
    </div>
  );
};

export default Contribution;
