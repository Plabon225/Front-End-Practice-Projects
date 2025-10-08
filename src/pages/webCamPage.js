import React from 'react';
import Webcam from "react-webcam";

const WebCamPage = () => {

    const webcamRef = React.useRef(null);
    const [url, setUrl] = React.useState(null);
    const videoConstraints = {
        width: 540,
        facingMode: "environment"
    };

    const capturePhoto = () => {
        const imageSrc = webcamRef.current.getScreenshot();
        setUrl(imageSrc);
    };

    return (
        <div className="container">
            <div className="row py-5">
                <div className="col-md-6 offset-md-3">
                    <h2>WebCam Camera</h2>
                    <hr/>
                    <Webcam
                        ref={webcamRef}
                        audio={false}
                        screenshotFormat="image/jpeg"
                        videoConstraints={videoConstraints}
                    />

                    <button onClick={capturePhoto} className="btn btn-success mx-2">Capture</button>
                    <button onClick={()=>setUrl(null)} className="btn btn-warning">Refresh</button>

                    <hr/>
                    {url && (
                        <div className="my-3">
                            <h4>Captured Image:</h4>
                            <img src={url} alt='photograph' className="img-fluid mb-3"/>
                            <a
                                href={url}
                                download="captured_image.jpg"
                                className="btn btn-primary"
                            >
                                Download Image
                            </a>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default WebCamPage;