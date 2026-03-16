import React from "react";


function UploadButton({ uploadFile, uploading }: any) {
  return (
    <button className="UploadButton"
      onClick={uploadFile}
      disabled={uploading}
      
    >
      {uploading ? "Signing your PDF..." : "Upload & Sign PDF"}
    </button>
  );
}

export default UploadButton;