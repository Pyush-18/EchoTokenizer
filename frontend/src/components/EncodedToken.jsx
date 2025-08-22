import { Copy } from "lucide-react";
import {useRef} from 'react'
import {toast} from 'react-hot-toast'
function EncodedToken({ encodedToken }) {
    const tokenRef = useRef()

    const handleCopyToken = () => {
        if(tokenRef.current){
            const textToCopy = tokenRef.current.innerText
            navigator.clipboard.writeText(textToCopy)
            toast.success('Encoded token copied successfully')
        }
    }

  return (
    <div className="max-w-xl mt-3 bg-neutral-800 p-4 overflow-auto min-h-[300px] text-gray-700 rounded-lg shadow-md">
      <div className="text-white mb-3 border-b border-white pb-2 flex items-center justify-between">
        <h2 className="text-xl font-semibold">Encoded token</h2>
        <p>Token count: {encodedToken.length}</p>
      </div>
      {encodedToken.length > 0 ? (
        <div className="flex items-center justify-between flex-wrap gap-2 relative">
          <p ref={tokenRef} className="font-medium text-sm px-3 py-1 text-white">
            {encodedToken.join(" , ")}
          </p>
          <div className="border absolute -bottom-48 right-2  border-neutral-700 rounded-lg cursor-pointer p-2" onClick={handleCopyToken}>
            <Copy
              size={20}
              className="text-white hover:text-white/70 transition-colors duration-200"
            />
          </div>
        </div>
      ) : (
        <p className="text-neutral-600 ">
          No encoded tokens to display yet. Start typing!
        </p>
      )}
    </div>
  );
}

export default EncodedToken;
