import ProjectExplorer from "../components/projectExplorer.jsx";

function Home() {
  return (
    <main className="home">
      <section className="homeHeading">
        <h1>Hi, I’m Teagan.</h1>
        <p>I build full-stack web apps. Open a folder to look around.</p>
      </section>
      <ProjectExplorer featuredOnly showOpenButton />
    </main>
  );
}

export default Home;