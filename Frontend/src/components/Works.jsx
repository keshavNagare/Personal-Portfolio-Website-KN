import React from "react";
import { styles } from "../style";
import { SectionWrapper } from "../hoc";
import { motion } from "framer-motion";
import { slideIn } from "../utils/motion";
import { FaGithub, FaGlobe } from "react-icons/fa";

// Example project images (replace with your project images)
import project1 from "../assets/Powerpay.png";

const projects = [
  {
    name: "PowerPay - Electricity Bill Management",
    description:
      "A web app to automate electricity billing, monitor payments, and manage customer accounts efficiently.",
    features: [
      "Automated billing based on consumption and dynamic rates",
      "Real-time dashboard to monitor customers, bills, and payments",
      "Secure and reliable data storage with encryption",
      "Role-based access for Admin and Customer",
      "Payment integration for seamless bill settlement",
    ],
    image: project1,
    github: "https://github.com/keshavNagare/PowerPe",
    website: "https://power-pe.vercel.app/",
  },
  // Add more projects here if needed
];

const Works = () => {
  const [firstProject, ...otherProjects] = projects;

  return (
    <div>
      {/* Section Header */}
      <div className="text-center pt-[60px] pb-[22px] xs:pt-[56px] xs:pb-[20px] md:pt-[82px]">
        <p className={`${styles.sectionHeadText}`}>Work</p>
      </div>

      <div className="px-4 md:px-8 lg:px-16 py-8 space-y-12">
        {/* First Project Full Width */}
        <motion.div
          variants={slideIn("up", "spring", 0, 0.1)}
          className="flex flex-col rounded-3xl shadow-lg overflow-hidden border border-gray-600 hover:scale-105 transition-transform duration-300 bg-gradient-to-r from-[rgba(255,255,255,0.1)] to-[rgba(45,45,45,0.9)] backdrop-blur-[12px]"
        >
          {/* Project Image with hover scale & responsive sizing */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.3 }}
            className="w-full flex justify-center items-center p-4 sm:p-2"
          >
            <img
              src={firstProject.image}
              alt={firstProject.name}
              className="w-full max-h-[400px] sm:max-h-[300px] md:max-h-[450px] object-contain rounded-3xl filter [filter:brightness(1.1)_contrast(1.2)_drop-shadow(2px_2px_5px_white)_saturate(1.3)]"
            />
          </motion.div>

          {/* Project Info */}
          <div className="px-6 py-6 flex flex-col gap-4">
            <h2 className="text-[1.75rem] sm:text-[1.6rem] md:text-[2.2rem] font-semibold text-gray-800 dark:text-white mb-3">
              {firstProject.name}
            </h2>
            <p className="text-gray-600 dark:text-gray-300 text-[1rem] md:text-[1.1rem] mb-3">
              {firstProject.description}
            </p>

            {/* Features */}
            <div className="mt-4">
              <h3 className="text-[1.2rem] md:text-[1.3rem] font-semibold text-gray-800 dark:text-white mb-2 flex items-center gap-2">
                Features :
              </h3>
              <ul className="list-disc list-inside text-gray-600 dark:text-gray-300 ml-4 space-y-1">
                {firstProject.features.map((feature, idx) => (
                  <li key={idx}>{feature}</li>
                ))}
              </ul>
            </div>

            {/* Buttons */}
            <div className="flex gap-4 mt-4 flex-wrap">
              <a
                href={firstProject.github}
                target="_blank"
                rel="noopener noreferrer"
                className="border-[1px] rounded-[8px] p-[10px] xs:btnsize flex items-center gap-2 justify-center bg-gray-800 text-white font-semibold hover:bg-gray-700 transition-all duration-200"
              >
                <FaGithub size={18} /> GitHub
              </a>
              <a
                href={firstProject.website}
                target="_blank"
                rel="noopener noreferrer"
                className="border-[1px] rounded-[8px] p-[10px] xs:btnsize flex items-center gap-2 justify-center bg-[#07bae2d9] text-white font-semibold hover:bg-[#0563c3d9] transition-all duration-200"
              >
                <FaGlobe size={18} /> Website
              </a>
            </div>
          </div>
        </motion.div>

        {/* Remaining Projects */}
        {otherProjects.length > 0 && (
          <div className="flex flex-col gap-8">
            {otherProjects.map((project, index) => (
              <motion.div
                key={index}
                variants={slideIn("up", "spring", index * 0.3, 0.6)}
                className="flex flex-col md:flex-row rounded-2xl shadow-lg overflow-hidden border border-gray-600 hover:scale-105 transition-transform duration-300 bg-gradient-to-r from-[rgba(255,255,255,0.05)] to-[rgba(45,45,45,0.9)] backdrop-blur-[10px]"
              >
                {/* Project Image with responsive scaling */}
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.3 }}
                  className="md:w-1/3 w-full flex justify-center items-center p-4 sm:p-2"
                >
                  <img
                    src={project.image}
                    alt={project.name}
                    className="w-full max-h-[400px] sm:max-h-[280px] md:max-h-[380px] object-contain rounded-2xl filter [filter:brightness(1.1)_contrast(1.2)_drop-shadow(1px_1px_3px_white)_saturate(1.2)]"
                  />
                </motion.div>

                {/* Project Info */}
                <div className="md:w-2/3 w-full flex flex-col justify-between px-6 py-6">
                  <h2 className="text-[1.5rem] sm:text-[1.4rem] md:text-[1.8rem] font-semibold text-gray-800 dark:text-white mb-2">
                    {project.name}
                  </h2>
                  <p className="text-gray-600 dark:text-gray-300 text-[1rem] md:text-[1.1rem] mb-3">
                    {project.description}
                  </p>

                  {/* Features */}
                  <div>
                    <h3 className="text-[1.2rem] md:text-[1.3rem] font-semibold text-gray-800 dark:text-white mb-2 flex items-center gap-2">
                      <span className="w-4 h-4 bg-green-500 rounded-full inline-block"></span>
                      Features:
                    </h3>
                    <ul className="list-disc list-inside text-gray-600 dark:text-gray-300 mb-4 ml-4 space-y-1">
                      {project.features.map((feature, idx) => (
                        <li key={idx}>{feature}</li>
                      ))}
                    </ul>
                  </div>

                  {/* Buttons */}
                  <div className="flex gap-4 mt-4 flex-wrap">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="border-[1px] rounded-[8px] p-[10px] xs:btnsize flex items-center gap-2 justify-center bg-gray-800 text-white font-semibold hover:bg-gray-700 transition-all duration-200"
                    >
                      <FaGithub size={18} /> GitHub
                    </a>
                    <a
                      href={project.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="border-[1px] rounded-[8px] p-[10px] xs:btnsize flex items-center gap-2 justify-center bg-[#07bae2d9] text-white font-semibold hover:bg-[#0563c3d9] transition-all duration-200"
                    >
                      <FaGlobe size={18} /> Website
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default SectionWrapper(Works, "works");
