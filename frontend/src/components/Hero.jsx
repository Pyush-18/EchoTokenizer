import { EncodedToken, DecodedToken } from "./index";
import axios from "axios";
import { useEffect, useState } from "react";
import { toast } from "react-hot-toast";

function Hero({ input, setInput, tokens }) {
  const [encodedToken, setEncodedToken] = useState([]);
  const [cache, setCache] = useState({});

  const encodeText = async () => {
    if (cache[input]) {
      console.log("cache :", cache);
      setEncodedToken(cache[input]);
      return;
    }
    try {
      const response = await axios.post(
        `http://localhost:8080/encode`,
        { text: input },
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
      if (response.data.encodedText) {
        setEncodedToken(response.data.encodedText);
        setCache((prev) => ({ ...prev, [input]: response.data.encodedText }));
      }
    } catch (error) {
      setEncodedToken([]);
      toast.error(error?.response.data.error || "Error while encode the text");
    }
  };
  useEffect(() => {
    const timer = setTimeout(() => {
      if (input.trim() !== "") {
        encodeText();
      } else {
        {
          setEncodedToken([]);
          setCache({});
        }
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [input]);
  return (
    <div className="grid grid-cols-2 gap-10 max-w-4xl mx-auto">
      <div className="max-w-4xl mx-auto">
        {/* input area */}
        <div className="border border-neutral-600 max-w-xl h-90 p-4 rounded-xl">
          <p className="my-2 text-neutral-300">
            Type or paste text below, and watch it magically break down into
            individual words (tokens) in real time!
          </p>
          <textarea
            className="border border-neutral-700 p-4 outline-none w-full min-h-60 rounded-xl focus:border-neutral-400 text-neutral-400"
            type="text"
            placeholder="Start typing or paste your text..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
        </div>

        {/* token splitted output */}
        <div className="max-w-xl mt-3 bg-neutral-800 rounded-lg p-4 overflow-auto max-h-[300px] shadow-inner text-gray-700">
          <h2 className="text-xl font-semibold text-white mb-3 border-b border-white pb-2">
            Tokens
          </h2>
          {tokens.length > 0 ? (
            <div className="flex flex-wrap gap-2">
              {tokens.map((token, index) => (
                <span
                  key={index}
                  className="bg-neutral-200 font-medium text-sm px-3 py-1 rounded-full shadow-md transform transition-transform duration-150 hover:scale-105 cursor-default"
                >
                  {token}
                </span>
              ))}
            </div>
          ) : (
            <p className="text-gray-500 italic">
              No tokens to display yet. Start typing!
            </p>
          )}
        </div>
      </div>
      <div className="flex flex-col gap-10 grow-2">
        <EncodedToken encodedToken={encodedToken} />
        <DecodedToken />
      </div>
    </div>
  );
}

export default Hero;
