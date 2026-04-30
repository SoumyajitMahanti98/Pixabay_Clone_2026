// ErrorMessage.jsx
import React from "react";
import { BiErrorCircle } from "react-icons/bi";

const ErrorMessage = ({
  message = "Something went wrong. Please try again.",
}) => {
  return (
    <div className="flex flex-col items-center justify-center h-64 gap-3">
      <BiErrorCircle size={48} className="text-red-400" />
      <p className="text-red-400 text-sm">{message}</p>
    </div>
  );
};
export default ErrorMessage;
