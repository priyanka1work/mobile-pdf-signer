import React, { useState } from "react";
import FileUpload from "./components/FileUpload";
import UploadButton from "./components/UploadButton";
import PdfViewer from "./components/PdfViewer";
import { signPdf } from "./api/api";
import './App.css';
function App() {
  const [file, setFile] = useState<any>(null);
  const [signedUrl, setSignedUrl] = useState<any>(null);
  const [uploading, setUploading] = useState(false);

  
  const uploadFile = async () => {
    if (!file) {
      alert("Please select a PDF first!");
      return;
    }

    setUploading(true);

    try {
      const url = await signPdf(file);
      setSignedUrl(url);
      alert("Your PDF has been signed successfully! ");
    } catch (error) {
      alert("Something went wrong during signing. Try again!");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="app"
      
    >
      <h2 >
        Mobile PDF Signing App
      </h2>

   
      <FileUpload setFile={setFile} />

   
      {file && <p>Selected: <strong>{file.name}</strong></p>}

    
      <UploadButton uploadFile={uploadFile} uploading={uploading} />

    
      <PdfViewer signedUrl={signedUrl} />
    </div>
  );
}

export default App;