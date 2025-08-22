import { useEffect, useState } from "react";
import { Navbar, Hero, EncodedToken } from './components/index'


function App() {
  const [input, setInput] = useState("");
  const [tokens, setTokens] = useState([]);

  useEffect(() => {
    const generateTokens = () => {
      if (input.trim() === "") {
        setTokens([]);
        return;
      }
      const tokens = input.split(/\s+/).filter((token) => token !== "");
      console.log(tokens);
      setTokens(tokens);
    };
    generateTokens();
  }, [input]);

  return (
    <div className="w-full h-screen bg-neutral-900 text-white">
      <Navbar />
      <Hero input={input} setInput={setInput} tokens={tokens} />
        
      </div>
  );
}

export default App;
