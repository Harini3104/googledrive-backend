exports.uploadFile = async (req, res) => {
  // OFFLINE DUMMY RESPONSE
  const dummyFile = {
    _id: Date.now(),
    fileName: "sample.pdf",
    fileUrl: "https://dummy-url/sample.pdf",
    createdAt: new Date(),
  };

  console.log("Dummy upload:", dummyFile);

  res.json(dummyFile);
};
exports.getFiles = async (req, res) => {
  // OFFLINE DUMMY FILE LIST
  const dummyFiles = [
    {
      _id: 1,
      fileName: "resume.pdf",
      createdAt: new Date(),
    },
    {
      _id: 2,
      fileName: "project-report.docx",
      createdAt: new Date(),
    },
    {
      _id: 3,
      fileName: "image.png",
      createdAt: new Date(),
    },
  ];

  res.json(dummyFiles);
};
