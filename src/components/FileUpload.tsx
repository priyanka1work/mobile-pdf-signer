import React from "react";


function FileUpload({ setFile }: any) {
  const handleChange = (e: any) => {
    const selected = e.target.files[0];
    if (!selected) return;

    if (selected.type !== "application/pdf") {
      alert("Oops! Please upload a PDF file only.");
      return;
    }

    setFile(selected);
  };

  return (
    <div className="fileupload">
      <input
        type="file"
        accept="application/pdf"
        onChange={handleChange}
      />
    </div>
  );
}

export default FileUpload;