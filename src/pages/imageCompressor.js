import React from 'react';
import imageCompression from 'browser-image-compression';

const ImageCompressor = () => {

    const [orginalImg, setOriginalImg] = React.useState(null);
    const [compressedImg, setCompressedImg] = React.useState(null);
    const [originalSize, setOriginalSize] = React.useState(0);
    const [compressedSize, setCompressedSize] = React.useState(0);
    const [isCompressing, setIsCompressing] = React.useState(false);

    const handleImgUpload = (event) => {
        const file = event.target.files[0];
        if (file) {
            setOriginalImg(file);
            setOriginalSize((file.size / 1024).toFixed(2)); // size in KB
            setCompressedImg(null);
            setCompressedSize(0);
        }
    };

    const handleCompression = async () => {
        if (!orginalImg) {
            alert('Please upload an image first.');
            return;
        }
        const options = {
            maxSizeMB: 1,
            maxWidthOrHeight: 1024,
            useWebWorker: true
        };
        try {
            setIsCompressing(true);
            const compressedFile = await imageCompression(orginalImg, options);
            const compressedFileUrl = URL.createObjectURL(compressedFile);
            setCompressedImg(compressedFileUrl);
            setCompressedSize((compressedFile.size / 1024).toFixed(2)); // size in KB
            setIsCompressing(false);
        }catch (error) {
            console.error('Compression error:', error);
            setIsCompressing(false);
        }
    };

    return (
        <div className="container">
            <div className="row image-compressor mt-5">
                <div className="col-md-6">
                <div className="upload-section">
                    <input type="file" accept="image/*" onChange={handleImgUpload} className="form-control" />
                </div>
                {
                    orginalImg && (
                        <>
                        <div className="preview-section ">
                            <h3>Original Image</h3>
                            <img src={URL.createObjectURL(orginalImg)} alt={'Original'} className="img-fluid preview-img"/>
                            <p>Size: {originalSize} KB</p>
                        </div>
                            <button className='compress-button' onClick={handleCompression} disabled={isCompressing}>
                                {isCompressing ? 'Compressing...' : 'Compress Image'}
                            </button>
                        </>
                    )
                }
                </div>
                <div className="col-md-6 mt-5">
                    {compressedImg && (
                        <div className="preview-section">
                            <h3>Compressed Image</h3>
                            <img src={compressedImg} alt={'Compressed'} className="img-fluid preview-img"/>
                            <p>Size: {compressedSize} KB</p>
                            <a href={compressedImg} download="compressed_image.jpg">
                                <button className='download-button'>Download</button>
                            </a>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ImageCompressor;