const logos = [
  "REACT", "NEXT.JS", "TYPESCRIPT", "PYTHON", "PYTORCH", "TAILWIND", "NODE.JS", "AWS",
  "SQL", "SUPABASE", "VERCEL", "GROQ", "HUGGING FACE", "SCIKIT-LEARN", "PANDAS", "NUMPY",
  "RAG", "MCP", "GIT", "VS CODE", "DOCKER", "KUBERNETES", "JUPYTER", "STREAMLIT", "POSTGRESQL",
  "REST API", "GRAPHQL"
];

function Group({ hidden }: { hidden?: boolean }) {
  return (
    <ul className="marquee-group" aria-hidden={hidden || undefined}>
      {logos.map((logo) => (
        <li key={logo} className="logo-item font-grotesk text-[14px] md:text-[16px] font-bold tracking-[2px]">
          {logo}
        </li>
      ))}
    </ul>
  );
}

export default function Logos() {
  return (
    <section className="flex flex-col items-center w-full bg-c-0f0f0f py-[48px] gap-[32px]">
      <span className="font-ibm-mono text-[11px] text-c-444444 tracking-[3px]">TECH I WORK WITH</span>
      <div className="marquee">
        <div className="marquee-track">
          <Group />
          <Group hidden />
        </div>
      </div>
    </section>
  );
}
