export default function ProjectCard({ project }) {
  return (
    <div
      key={project.id}
      className="cursor-pointer rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300 flex flex-col h-[80vh] group"
    >
      {/* Image fills the card */}
      <div className="relative flex-1 overflow-hidden">
        <img
          src={project.img}
          alt={project.title}
          className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
        />

        {/* Overlay text */}
        <div className="absolute  bottom-16 md:bottom-6 left-6 right-6
                bg-white/70 backdrop-blur-sm p-4 rounded-lg 
                opacity-100 md:opacity-0 translate-y-10 
                transition-all duration-1000 ease-out 
                group-hover:opacity-100 group-hover:translate-y-0">
  <h2
            className="text-2xl font-bold text-black mb-2"
            style={{ fontFamily: "Bebas Neue, sans-serif" }}
          >
            {project.title}
          </h2>
          <p
            className="text-black/80 text-sm"
            style={{ fontFamily: "Poppins, sans-serif" }}
          >
            {project.description}
          </p>
        </div>
      </div>
    </div>
  );
}