
export const signPdf = async (file: any) => {
    const formData = new FormData();
    formData.append("pdf", file);
  
   
    await new Promise((resolve) => setTimeout(resolve, 2000));
  
  
    return URL.createObjectURL(file);
  };