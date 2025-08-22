import React from "react";
import { toast } from "react-hot-toast";
import axios from "axios";
import { RotateCcw } from "lucide-react";

function DecodedToken() {
  const [decodedText, setDecodedText] = React.useState("");
  const [inputValue, setInputValue] = React.useState("");
  const decodeText = async () => {
    if (inputValue.trim() === "") {
      return;
    }
    const initialTokenArr = inputValue.split(",");
    const tokenfinalArr = initialTokenArr.map((token) =>
      parseInt(token.trim())
    );
    try {
      const response = await axios.post(
        `http://localhost:8080/decode`,
        { token: tokenfinalArr },
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
      console.log(response.data);
      if (
        response.data.decodedText &&
        response.data.decodedText.trim() !== ""
      ) {
        setDecodedText(response.data.decodedText);
      }
    } catch (error) {
      console.log(error);
      toast.error(error?.response.data.error || "Error while decode the token");
    }
  };

  const resetHandler = () => {
    setInputValue("");
    setDecodedText("");
  }

  return (
    <div className="max-w-xl mt-3 bg-neutral-800 p-4 overflow-auto max-h-[300px] text-gray-700 rounded-lg shadow-md">
      <div className="text-white mb-3 border-b border-white pb-2 flex items-center justify-between">
        <h2 className="text-xl font-semibold">Decoded Text</h2>
        <p>Token count: {decodedText.length}</p>
      </div>

      <div className="flex items-center justify-between text-white flex-wrap gap-2 mt-5">
        <div className="w-full flex items-center gap-3">
          <input
            type="text"
            placeholder="Paste your token here..."
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            className="w-full px-3 py-1 outline-none border focus:border-neutral-300 rounded-md"
          />
          <button
            className="px-3 py-1 bg-blue-700 rounded-md hover:bg-blue-600 transition-colors duration-200"
            onClick={decodeText}
          >
            Decode
          </button>
        </div>
        {decodedText && (
          <div className="flex items-center justify-between w-full mt-2">
            <p className="font-medium text-md text-white">
              Text : {decodedText}
            </p>

            <div className="border border-neutral-600 rounded-lg p-1 cursor-pointer hover:bg-neutral-700 duration-200 transition-colors" onClick={resetHandler}>
              <RotateCcw size={20}/>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default DecodedToken;
