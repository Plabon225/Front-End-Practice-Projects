import React from 'react';

const ImageToBase64 = () => {

    const [base64, setBase64] = React.useState("");
    const [fileName, setFileName] = React.useState("");
    const [copySuccess, setCopySuccess] = React.useState("");
    const handleFileChange = (event) => {
        const file = event.target.files[0];
        if (file) {
            setFileName(file.name);
            const reader = new FileReader();
            reader.onloadend = () => {
                setBase64(reader.result);
            };
            reader.readAsDataURL(file);
        }
    };
    const handleCopy = () => {
        if (base64) {
            navigator.clipboard.writeText(base64).then(() => {
                setCopySuccess("Copied to clipboard!");
                setTimeout(() => setCopySuccess(""), 2000);
            })
        }
    }

    return (
        <div className="container">
            <h1 className="text-center">Image To Base64</h1>
            <div className="card shadow mt-4">
                <div className="card-body">
                    <div className="mb-3">
                        <label htmlFor="imageUpload" className="form-label">Select an image file:</label>
                        <input
                         type="file"
                            className="form-control"
                            id="imageUpload"
                            accept="image/*"
                         onChange={handleFileChange}
                        />
                    </div>
                    {base64 && (
                        <>
                            <div className="mt-4">
                                <h5>File Name: {fileName}</h5>
                                <h6>Base64 Output:</h6>
                                <textarea
                                    className="form-control mb-3"
                                    rows='10'
                                    readOnly
                                    value={base64}
                                ></textarea>
                            </div>
                            <div className="d-flex gap-2 align-content-center">
                                <div className='mr-2'>
                                    <button className='btn btn-success' onClick={handleCopy}>Upload
                                        Copy Code
                                    </button>
                                </div>

                            <div className="d-flex align-content-center">
                                {copySuccess && (
                                    <span className="text-success fw-bold">{copySuccess}</span>
                                )}
                            </div>
                            </div>
                            <div>
                                <img
                                    src={base64}
                                    alt="Uploaded"
                                    className="img-fluid rounded mt-3"

                                />
                            </div>
                        </>
                        )}
                </div>

            </div>
        </div>
    );
};

export default ImageToBase64;