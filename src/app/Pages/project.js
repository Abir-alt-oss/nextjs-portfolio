import Image from "next/image";

export default function Projects() {
  return (
    <div>
      <h1>My Projects</h1>

      <div>
        <Image
          src="/images/project1.png"
          width={300}
          height={200}
          alt="Project 1"
        />
        <h3>Project One</h3>
        <p>Description of project one.</p>
      </div>

      <div>
        <Image
          src="/images/project2.png"
          width={300}
          height={200}
          alt="Project 2"
        />
        <h3>Project Two</h3>
        <p>Description of project two.</p>
      </div>
    </div>
  );
}
