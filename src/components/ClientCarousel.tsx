// // // import React from 'react';

// // // // Client logos data. Using online SVG URLs for demonstration.
// // // const clients = [
// // //   { name: 'Google', logo: 'https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg' },
// // //   { name: 'Apple', logo: 'https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg' },
// // //   { name: 'Microsoft', logo: 'https://upload.wikimedia.org/wikipedia/commons/9/96/Microsoft_logo_%282012%29.svg' },
// // //   { name: 'Amazon', logo: 'https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg' },
// // //   { name: 'IBM', logo: 'https://upload.wikimedia.org/wikipedia/commons/5/51/IBM_logo.svg' },
// // //   // Duplicate the logos to create a seamless infinite loop effect
// // //   { name: 'Google', logo: 'https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg' },
// // //   { name: 'Apple', logo: 'https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg' },
// // //   { name: 'Microsoft', logo: 'https://upload.wikimedia.org/wikipedia/commons/9/96/Microsoft_logo_%282012%29.svg' },
// // //   { name: 'Amazon', logo: 'https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg' },
// // //   { name: 'IBM', logo: 'https://upload.wikimedia.org/wikipedia/commons/5/51/IBM_logo.svg' },
// // // ];

// // // export default function ClientCarousel() {
// // //   return (
// // //     <section id="clients" className="py-20 bg-white">
// // //       <style jsx="true">{`
// // //         .animate-scroll {
// // //           animation: scroll-logos 40s linear infinite;
// // //         }

// // //         @keyframes scroll-logos {
// // //           from {
// // //             transform: translateX(0);
// // //           }
// // //           to {
// // //             transform: translateX(-50%);
// // //           }
// // //         }
// // //       `}</style>
// // //       <div className="container mx-auto px-4 sm:px-6 lg:px-8">
// // //         <div className="text-center mb-12">
// // //           <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
// // //             Our Clients
// // //           </h2>
// // //           <p className="mt-4 text-lg text-gray-600">
// // //             We are proud to partner with leading companies across various industries.
// // //           </p>
// // //         </div>

// // //         <div className="overflow-hidden relative w-full">
// // //           <div className="flex animate-scroll">
// // //             {clients.map((client, index) => (
// // //               <div key={index} className="flex-shrink-0 w-1/5 px-4 flex items-center justify-center py-6">
// // //                 <img
// // //                   src={client.logo}
// // //                   alt={`${client.name} Logo`}
// // //                   className="max-h-12 w-auto"
// // //                 />
// // //               </div>
// // //             ))}
// // //           </div>
// // //         </div>
// // //       </div>
// // //     </section>
// // //   );
// // // }



// // import React from 'react';

// // // Updated client logos data with online SVG URLs
// // const clients = [
// //   { name: 'Google', logo: 'https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg' },
// //   { name: 'Microsoft', logo: 'https://upload.wikimedia.org/wikipedia/commons/9/96/Microsoft_logo_%282012%29.svg' },
// //   { name: 'Amazon', logo: 'https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg' },
// //   { name: 'IBM', logo: 'https://upload.wikimedia.org/wikipedia/commons/5/51/IBM_logo.svg' },
// //   { name: 'Wipro', logo: 'https://upload.wikimedia.org/wikipedia/commons/8/80/Wipro_Logo.svg' },
// //   { name: 'Accenture', logo: 'https://upload.wikimedia.org/wikipedia/commons/c/c4/Accenture.svg' },
// //   { name: 'Oracle', logo: 'https://upload.wikimedia.org/wikipedia/commons/5/50/Oracle_logo.svg' },
// //   // Duplicated logos for seamless infinite scroll
// //   { name: 'Google', logo: 'https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg' },
// //   { name: 'Microsoft', logo: 'https://upload.wikimedia.org/wikipedia/commons/9/96/Microsoft_logo_%282012%29.svg' },
// //   { name: 'Amazon', logo: 'https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg' },
// //   { name: 'IBM', logo: 'https://upload.wikimedia.org/wikipedia/commons/5/51/IBM_logo.svg' },
// //   { name: 'Wipro', logo: 'https://upload.wikimedia.org/wikipedia/commons/8/80/Wipro_Logo.svg' },
// //   { name: 'Accenture', logo: 'https://upload.wikimedia.org/wikipedia/commons/c/c4/Accenture.svg' },
// //   { name: 'Oracle', logo: 'https://upload.wikimedia.org/wikipedia/commons/5/50/Oracle_logo.svg' },
// // ];

// // export default function ClientCarousel() {
// //   return (
// //     <section id="clients" className="py-12 bg-gray-50">
// //       <style jsx="true">{`
// //         .animate-scroll {
// //           animation: scroll-logos 30s linear infinite;
// //           display: flex;
// //         }

// //         @keyframes scroll-logos {
// //           from {
// //             transform: translateX(0);
// //           }
// //           to {
// //             transform: translateX(-50%);
// //           }
// //         }

// //         @media (max-width: 640px) {
// //           .animate-scroll {
// //             animation-duration: 20s;
// //           }
// //         }
// //       `}</style>
// //       <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
// //         <div className="text-center mb-8">
// //           <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-gray-900">
// //             Our Clients
// //           </h2>
// //           <p className="mt-3 text-base sm:text-lg text-gray-600 max-w-2xl mx-auto">
// //             We are proud to partner with leading companies across various industries.
// //           </p>
// //         </div>

// //         <div className="overflow-hidden relative w-full">
// //           <div className="animate-scroll">
// //             {clients.map((client, index) => (
// //               <div
// //                 key={index}
// //                 className="flex-shrink-0 w-1/2 sm:w-1/3 md:w-1/4 lg:w-1/6 px-2 sm:px-4 flex items-center justify-center py-4"
// //               >
// //                 <img
// //                   src={client.logo}
// //                   alt={`${client.name} Logo`}
// //                   className="h-8 sm:h-10 md:h-12 w-auto object-contain"
// //                 />
// //               </div>
// //             ))}
// //           </div>
// //         </div>
// //       </div>
// //     </section>
// //   );
// // }











// import React from 'react';

// // Updated client logos data with 20 unique SVG URLs
// const clients = [
//   { name: 'Google', logo: 'https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg' },
//   { name: 'Microsoft', logo: 'https://upload.wikimedia.org/wikipedia/commons/9/96/Microsoft_logo_%282012%29.svg' },
//   { name: 'Amazon', logo: 'https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg' },
//   { name: 'IBM', logo: 'https://upload.wikimedia.org/wikipedia/commons/5/51/IBM_logo.svg' },
//   { name: 'Wipro', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/89/Wipro_new_logo.svg/330px-Wipro_new_logo.svg.png' },
//   { name: 'Accenture', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/cd/Accenture.svg/375px-Accenture.svg.png' },
//   { name: 'Oracle', logo: 'https://upload.wikimedia.org/wikipedia/commons/5/50/Oracle_logo.svg' },
//   { name: 'Intel', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/85/Intel_logo_2023.svg/500px-Intel_logo_2023.svg.png' },
//   { name: 'Cisco', logo: 'https://upload.wikimedia.org/wikipedia/commons/6/64/Cisco_logo.svg' },
//   { name: 'Salesforce', logo: 'https://upload.wikimedia.org/wikipedia/commons/f/f9/Salesforce.com_logo.svg' },
//   { name: 'SAP', logo: 'https://upload.wikimedia.org/wikipedia/commons/5/59/SAP_2011_logo.svg' },
//   { name: 'Adobe', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/90/Adobe_Corporate_wordmark.svg/420px-Adobe_Corporate_wordmark.svg.png' },
//   { name: 'Deloitte', logo: 'https://upload.wikimedia.org/wikipedia/commons/0/0b/Deloitte_logo.svg' },
//   { name: 'Infosys', logo: 'https://upload.wikimedia.org/wikipedia/commons/9/93/Infosys_logo.svg' },
//   { name: 'TCS', logo: 'https://upload.wikimedia.org/wikipedia/commons/b/ba/Tata_Consultancy_Services_Logo.svg' },
//   { name: 'Capgemini', logo: 'https://upload.wikimedia.org/wikipedia/commons/5/58/Capgemini_201x_logo.svg' },
//   { name: 'HPE', logo: 'https://upload.wikimedia.org/wikipedia/commons/0/0e/Hewlett_Packard_Enterprise_logo.svg' },
//   { name: 'Nvidia', logo: 'https://upload.wikimedia.org/wikipedia/commons/a/a4/Nvidia_logo.svg' },
//   { name: 'ServiceNow', logo: 'https://upload.wikimedia.org/wikipedia/commons/2/2f/ServiceNow_logo.svg' },
//   { name: 'VMware', logo: 'https://upload.wikimedia.org/wikipedia/commons/2/29/VMware_Logo.svg' },
// ];

// export default function ClientCarousel() {
//   return (
//     <section id="clients" className="py-12 bg-gray-50">
//       <style jsx="true">{`
//         .animate-scroll {
//           animation: scroll-logos 50s linear infinite;
//           display: flex;
//         }

//         @keyframes scroll-logos {
//           from {
//             transform: translateX(0);
//           }
//           to {
//             transform: translateX(-100%);
//           }
//         }

//         .animate-scroll:hover {
//           animation-play-state: paused;
//         }

//         @media (max-width: 640px) {
//           .animate-scroll {
//             animation-duration: 30s;
//           }
//         }
//       `}</style>
//       <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="text-center mb-8">
//           <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-gray-900">
//             Our Clients
//           </h2>
//           <p className="mt-3 text-base sm:text-lg text-gray-600 max-w-2xl mx-auto">
//             We are proud to partner with leading companies across various industries.
//           </p>
//         </div>

//         <div className="overflow-hidden relative w-full">
//           <div className="animate-scroll">
//             {clients.map((client, index) => (
//               <div
//                 key={index}
//                 className="flex-shrink-0 w-1/2 sm:w-1/3 md:w-1/5 lg:w-1/6 px-2 sm:px-3 flex items-center justify-center py-4"
//               >
//                 <img
//                   src={client.logo}
//                   alt={`${client.name} Logo`}
//                   className="h-8 sm:h-10 md:h-12 w-auto object-contain"
//                 />
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }





import React from "react";

// Client logos
const clients = [
  { name: "Google", logo: "https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg" },
  { name: "Microsoft", logo: "https://upload.wikimedia.org/wikipedia/commons/9/96/Microsoft_logo_%282012%29.svg" },
  { name: "Amazon", logo: "https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg" },
  { name: "IBM", logo: "https://upload.wikimedia.org/wikipedia/commons/5/51/IBM_logo.svg" },
  { name: "Wipro", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/89/Wipro_new_logo.svg/330px-Wipro_new_logo.svg.png" },
  { name: "Accenture", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cd/Accenture.svg/375px-Accenture.svg.png" },
  { name: "Oracle", logo: "https://upload.wikimedia.org/wikipedia/commons/5/50/Oracle_logo.svg" },
  { name: "Intel", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/85/Intel_logo_2023.svg/500px-Intel_logo_2023.svg.png" },
  { name: "Cisco", logo: "https://upload.wikimedia.org/wikipedia/commons/6/64/Cisco_logo.svg" },
  { name: "Salesforce", logo: "https://upload.wikimedia.org/wikipedia/commons/f/f9/Salesforce.com_logo.svg" },
  { name: "SAP", logo: "https://upload.wikimedia.org/wikipedia/commons/5/59/SAP_2011_logo.svg" },
  { name: "Adobe", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/90/Adobe_Corporate_wordmark.svg/420px-Adobe_Corporate_wordmark.svg.png" },
  { name: "Deloitte", logo: "https://upload.wikimedia.org/wikipedia/commons/0/0b/Deloitte_logo.svg" },
  { name: "Infosys", logo: "https://upload.wikimedia.org/wikipedia/commons/9/93/Infosys_logo.svg" },
  { name: "TCS", logo: "https://upload.wikimedia.org/wikipedia/commons/b/ba/Tata_Consultancy_Services_Logo.svg" },
  { name: "Capgemini", logo: "https://upload.wikimedia.org/wikipedia/commons/5/58/Capgemini_201x_logo.svg" },
  { name: "HPE", logo: "https://upload.wikimedia.org/wikipedia/commons/0/0e/Hewlett_Packard_Enterprise_logo.svg" },
  { name: "Nvidia", logo: "https://upload.wikimedia.org/wikipedia/commons/a/a4/Nvidia_logo.svg" },
  { name: "ServiceNow", logo: "https://upload.wikimedia.org/wikipedia/commons/2/2f/ServiceNow_logo.svg" },
  { name: "VMware", logo: "https://upload.wikimedia.org/wikipedia/commons/2/29/VMware_Logo.svg" },
];

export default function ClientCarousel() {
  return (
    <section id="clients" className="py-16 bg-gradient-to-b from-gray-50 to-white">
      <style jsx="true">{`
        .animate-scroll {
          animation: scroll-logos 60s linear infinite;
          display: flex;
        }
        @keyframes scroll-logos {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-100%);
          }
        }
        .animate-scroll:hover {
          animation-play-state: paused;
        }
        @media (max-width: 640px) {
          .animate-scroll {
            animation-duration: 40s;
          }
        }
      `}</style>

      <div className="w-full max-w-7xl mx-auto px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight">
            Our Trusted Clients
          </h2>
          <p className="mt-3 text-lg text-gray-600 max-w-2xl mx-auto">
            We are proud to partner with world-leading companies across industries.
          </p>
        </div>

        {/* Carousel */}
        <div className="overflow-hidden relative w-full">
          <div className="animate-scroll gap-6 md:gap-12">
            {clients.map((client, index) => (
              <div
                key={index}
                className="flex-shrink-0 w-1/2 sm:w-1/3 md:w-1/5 lg:w-1/6 px-4 flex items-center justify-center py-6"
              >
                <img
                  src={client.logo}
                  alt={`${client.name} Logo`}
                  className="h-10 sm:h-12 md:h-14 w-auto object-contain hover:h-16 hover:w-auto transition duration-300 ease-in-out"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
