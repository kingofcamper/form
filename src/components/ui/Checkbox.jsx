import { Check } from "lucide-react";

const Checkbox = ({ checked, indeterminate, onChange }) => {
  return (
    <button
      onClick={onChange}
      className={`
        w-6 h-6 rounded-md cursor-pointer border flex items-center justify-center transition-all duration-200 
        ${
          checked
            ? "bg-blue-500 border-blue-500 shadow-glow"
            : indeterminate
            ? "bg-white border-[#BDBDBD] hover:shadow-glow"
            : "bg-white border-[#E1E1E1] hover:border-gray-400 hover:shadow-glow"
        }
        active:shadow-glow-active
      `}
      aria-checked={checked}
    >
      {indeterminate && <Check className="w-6 h-6 text-[#BDBDBD]" strokeWidth={2} />}
      {checked && <Check className="w-6 h-6 text-white" strokeWidth={2} />}
    </button>
  );
};

export default Checkbox;
