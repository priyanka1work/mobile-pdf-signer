import React from "react";


function PdfViewer({ signedUrl }: any) {
  if (!signedUrl) return null;

  return (
    <div className="pdfViewer">
      <h3 >Your Signed PDF:</h3>
      <iframe
        src={signedUrl}
        width="100%"
        height="400px"
       
        title="Signed PDF"
      />
    </div>
  );
}

export default PdfViewer;