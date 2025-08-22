export default function Work() {
  const ArrowIcon = () => (
    <svg 
      width="26" 
      height="27" 
      viewBox="0 0 26 27" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      className="w-[26px] h-[26px] flex-shrink-0"
    >
      <path 
        fillRule="evenodd" 
        clipRule="evenodd" 
        d="M6.32105 19.9014C5.98258 19.5629 5.98258 19.0141 6.32105 18.6758L17.8416 7.15518H10.4005C9.92189 7.15518 9.53387 6.76715 9.53387 6.28851C9.53387 5.80987 9.92189 5.42184 10.4005 5.42184H19.9339C20.1637 5.42184 20.3842 5.51316 20.5468 5.67569C20.7092 5.83823 20.8005 6.05865 20.8005 6.28851V15.8219C20.8005 16.3005 20.4124 16.6885 19.9339 16.6885C19.4553 16.6885 19.0672 16.3005 19.0672 15.8219V8.38084L7.54669 19.9014C7.20824 20.2398 6.6595 20.2398 6.32105 19.9014Z" 
        fill="black"
      />
    </svg>
  );

  const projects = [
    {
      name: "Musea",
      hasImage: true,
      image: "https://api.builder.io/api/v1/image/assets/TEMP/69945ce3c382ffe44f42c88a238e70be58d8fa48?width=798",
      hasArrow: true
    },
    {
      name: "Elara",
      hasImage: false,
      hasArrow: false
    },
    {
      name: "Verve", 
      hasImage: false,
      hasArrow: false
    },
    {
      name: "Zephyr",
      hasImage: false,
      hasArrow: false
    }
  ];

  return (
    <section className="w-full max-w-[447px] bg-julia-pink rounded-[20px] p-6 mb-6">
      <div className="space-y-0">
        {projects.map((project, index) => (
          <div key={project.name} className="relative">
            {/* Project Item */}
            <div className={`${index === 0 ? 'pb-[51px]' : 'py-[35px]'} ${index === projects.length - 1 ? 'pb-0' : ''}`}>
              {/* Project Name and Arrow */}
              <div className="flex justify-between items-start mb-4">
                <h3 className="font-gilroy text-[25px] font-medium text-julia-black">
                  {project.name}
                </h3>
                {project.hasArrow && (
                  <ArrowIcon />
                )}
              </div>
              
              {/* Project Image */}
              {project.hasImage && (
                <div className="w-full h-[269px] rounded-[16px] overflow-hidden relative">
                  <img 
                    src={project.image}
                    alt={`${project.name} project`}
                    className="w-full h-[400px] object-cover absolute -top-[113px] left-0"
                  />
                </div>
              )}
            </div>
            
            {/* Border */}
            {index < projects.length - 1 && (
              <div className="w-full h-[1px] bg-julia-coral"></div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
