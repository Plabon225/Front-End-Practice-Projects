import React from 'react';
import {QRCodeCanvas} from "qrcode.react";

const QrPage = () => {

    const [input, setInput] = React.useState("https://www.google.com");
    const [qrValue, setQrValue] = React.useState("");

    const downloadQr = () => {
        const canvas = document.querySelector("canvas");
        const imageDataURI = canvas.toDataURL("image/png")
        const el = document.createElement("a");
        el.href = imageDataURI;
        el.download = "qr-code.png";
        el.click();
    }

    const GenerateQr = (e) => {
        e.preventDefault();
        if (!input) {
            alert("Please enter a valid input");
            return;
        }
        setQrValue(input);
        }

    return (
        <div className="container my-5">
            <div className="row py-5">
                <div className="col-md-6 offset-md-3">
                    <h3 className='fw-bolder'>QR Code Generator</h3>
                    <hr/>
                    <div className="d-flex">
                        <input type="url"
                               value={input}
                               onChange={(e)=>setInput(e.target.value)}
                               className="form-control bg-light-subtle"
                               placeholder="Write something to generate qr code"/>
                        <button className="btn btn-success mx-2 text-nowrap" onClick={GenerateQr}>Generate QR</button>
                    </div>
                    {
                        input && (
                            <>
                                <div className="mt-4 mb-3">
                                    <QRCodeCanvas value={qrValue} size={200} level='M' />
                                </div>
                                <button className="btn mt-4 btn-success" onClick={downloadQr}>Download QR</button>
                            </>
                        )
                    }
                </div>
            </div>
        </div>
    );
};

export default QrPage;