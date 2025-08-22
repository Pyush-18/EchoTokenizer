import { Github, Twitter } from "lucide-react";

const icons = [
  {
    name: "github",
    icon: <Github />,
    url: 'https://github.com/Pyush-18'
  },
  {
    name: "twitter",
    icon: <Twitter />,
    url: 'https://x.com/PiyushJosh95109'
  },
];

function Navbar() {
  return (
    <div className="flex items-center justify-between max-w-4xl mx-auto p-10">
      <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-600 via-yellow-600 to-orange-400 bg-clip-text text-transparent">
        TokenizerEcho
      </h1>
      <div className="flex items-center gap-5">
        {icons.map((icon) => (
          <a
            className="bg-neutral-800 rounded-lg p-2 cursor-pointer hover:bg-neutral-700 duration-200 transition-colors"
            key={icon.name}
            href={icon.url}
          >
            {icon.icon}
          </a>
        ))}
      </div>
    </div>
  );
}

export default Navbar;
