import multer from "multer";  

//  initializing the multer storage 

const storage = multer.memoryStorage();

export  const upload = multer({
    storage:storage
});






