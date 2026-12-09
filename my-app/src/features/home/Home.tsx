import { LinkButton } from "../../components/LinkButton";

function Home() {
  return (
    <div className="flex flex-col justify-start w-screen h-screen bg-gray-100 p-30 pt-70">
      <p className="text-6xl font-bold">
        Vinícius Parelho
      </p>

      <p className="text-2xl">
        DESENVOLVEDOR DE SOFTWARE
      </p>

      <div className="flex flex-row justify-start">
        <div className="mt-10 pr-2">
          <LinkButton href="https://www.linkedin.com/in/vinicius-parelho/">
            LinkedIn
          </LinkButton>
        </div>
        <div className="mt-10">
          <LinkButton href="https://github.com/Parelho">
            GitHub
          </LinkButton>
        </div>
      </div>
    </div>
  );
}

export default Home;