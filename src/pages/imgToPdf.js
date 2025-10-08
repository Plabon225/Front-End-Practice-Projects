// import React from 'react';
// import { jsPDF } from "jspdf";
// import {Button, Container, Form} from "react-bootstrap";
//
// const ImgToPdf = () => {
//
//     const [photos, setPhotos] = React.useState([]);
//     const [paperSize, setPaperSize] = React.useState('a4');
//     const [margin, setMargin] = React.useState("normal");
//     const [imagePosition, setImagePosition] = React.useState("cover");
//
//     const changePhoto = (e) => {
//         setPhotos([...photos, ...e.target.files]);
//     }
//     const removePhoto = (index) => {
//         const updatedPhotos = [...photos];
//         updatedPhotos.splice(index, 1);
//         setPhotos(updatedPhotos);
//     }
//     const pageControl = (e) => {
//         const unit = {
//             a4: {width: 595.28, height: 841.89},
//             letter: {width: 612, height: 792},
//             legal: {width: 612, height: 1008},
//             executive: {width: 522, height: 756}
//         }
//         return unit[paperSize];
//     }
//     const marginControl = (e) => {
//         const margin = {
//             normal: 20,
//             narrow: 10,
//             modarate: 15
//         }
//         return margin [margin];
//     }
//     const pdfGenerate = () => {
//         const {width, height} = pageControl();
//         const margin = marginControl();
//         var doc = new jsPDF("p", "pt", paperSize);
//
//         photos.forEach((photo, index) => {
//             var img = URL.createObjectURL(photo);
//             if (index !== 0) {
//                 doc.addPage();
//             }
//
//             let x = margin;
//             let y = margin;
//             let imgWidth = width - margin * 2;
//             let imgHeight = height - margin * 2;
//
//             switch (imagePosition) {
//                 case "top":
//                     y = margin;
//                     imgHeight = (height - 2 * margin) / 2;
//                     break;
//                 case "center":
//                     y = (height - imgHeight) / 2;
//                     break;
//                 case "bottom":
//                     y = height - imgHeight - margin;
//                     break;
//                 case "cover":
//                     x = 0;
//                     y = 0;
//                     imgWidth = width;
//                     imgHeight = height;
//                     break;
//                 case "stretch":
//                     x = margin;
//                     y = margin;
//                     imgWidth = width - 2 * margin;
//                     imgHeight = height - 2 * margin;
//                     break;
//                 default:
//                     break;
//             }
//             doc.addImage(img, "jpeg", x, y, imgWidth, imgHeight);
//         });
//         doc.save("photos.pdf");
//     }
//
//     return (
//         <div className="container mt-4">
//             <div className="row ">
//                 <div className="col-lg-7 offset-md-3 mb-4">
//                     <h2>Image To PDF</h2>
//                     <hr/>
//                     <Form.Group>
//                         <Form.Control
//                             multiple
//                             type="file"
//                             name="photo"
//                             onChange={changePhoto}
//                             accept="image/png, image/jpeg, image/jpg"
//                         />
//                     </Form.Group>
//
//                     <Form.Group>
//                         <Form.Label>Paper Size</Form.Label>
//                         <Form.Control
//                         as="select"
//                         value={paperSize}
//                         onChange={(e) => setPaperSize(e.target.value)}
//                         >
//                             <option value="a4">A4</option>
//                             <option value="letter">Letter</option>
//                             <option value="legal">Legal</option>
//                             <option value="executive">Executive</option>
//                         </Form.Control>
//                     </Form.Group>
//
//                     <Form.Group>
//                         <Form.Label>Margin Size</Form.Label>
//                         <Form.Control
//                             as="select"
//                             value={margin}
//                             onChange={(e) => setMargin(e.target.value)}
//                         >
//                             <option value="normal">Normal</option>
//                             <option value="narrow">Narrow</option>
//                             <option value="modarate">Modarate</option>
//                         </Form.Control>
//                     </Form.Group>
//
//                     <Form.Group>
//                         <Form.Label>Image Position</Form.Label>
//                         <Form.Control
//                             as="select"
//                             value={imagePosition}
//                             onChange={(e) => setImagePosition(e.target.value)}
//                         >
//                             <option value="top">Top</option>
//                             <option value="center">Center</option>
//                             <option value="bottom">Bottom</option>
//                             <option value="cover">Cover</option>
//                             <option value="stretch">Stretch</option>
//                         </Form.Control>
//                     </Form.Group>
//
//                 </div>
//
//                 <div className="col-lg-2 offset-md-3 mb-4">
//                     <Button className='mt-5' variant="primary" onClick={pdfGenerate} disabled={photos.length === 0}>Download PDF</Button>
//                 </div>
//
//                 <div className="col-lg-3 offset-md-3">
//                     {
//                         photos.map((photo, index) => (
//                             <div key={index}>
//                                 <img src={URL.createObjectURL(photo)} alt="" width={250} height={250} className="rounded-circle shadow image-fit" />
//                                 <br/>
//                                 <button type="button" className="btn btn-secondary btn-lg" onClick={() => removePhoto(index)}>Remove</button>
//                             </div>
//                         ))
//                     }
//                 </div>
//
//             </div>
//         </div>
//     );
// };
//
// export default ImgToPdf;



import React from 'react';
import { jsPDF } from "jspdf";
import { Button, Form } from "react-bootstrap";

const ImgToPdf = () => {
    const [photos, setPhotos] = React.useState([]);
    const [paperSize, setPaperSize] = React.useState('a4');
    const [margin, setMargin] = React.useState("normal");
    const [imagePosition, setImagePosition] = React.useState("cover");

    const changePhoto = (e) => {
        setPhotos([...photos, ...Array.from(e.target.files)]);
    };

    const removePhoto = (index) => {
        const updatedPhotos = [...photos];
        updatedPhotos.splice(index, 1);
        setPhotos(updatedPhotos);
    };

    const pageControl = () => {
        const unit = {
            a4: { width: 595.28, height: 841.89 },
            letter: { width: 612, height: 792 },
            legal: { width: 612, height: 1008 },
            executive: { width: 522, height: 756 }
        };
        return unit[paperSize];
    };

    const marginControl = () => {
        const marginValues = {
            normal: 20,
            narrow: 10,
            modarate: 15
        };
        return marginValues[margin];
    };

    // ✅ Convert image File → Base64 (jsPDF compatible)
    const getBase64 = (file) => {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.readAsDataURL(file);
            reader.onload = () => resolve(reader.result);
            reader.onerror = (error) => reject(error);
        });
    };

    // ✅ Main function
    const pdfGenerate = async () => {
        const { width, height } = pageControl();
        const marginValue = marginControl();
        const doc = new jsPDF("p", "pt", paperSize, true);

        for (let index = 0; index < photos.length; index++) {
            const photo = photos[index];
            const base64 = await getBase64(photo); // <-- Proper Base64

            if (index !== 0) doc.addPage();

            let x = marginValue;
            let y = marginValue;
            let imgWidth = width - marginValue * 2;
            let imgHeight = height - marginValue * 2;

            switch (imagePosition) {
                case "top":
                    y = marginValue;
                    imgHeight = (height - 2 * marginValue) / 2;
                    break;
                case "center":
                    y = (height - imgHeight) / 2;
                    break;
                case "bottom":
                    y = height - imgHeight - marginValue;
                    break;
                case "cover":
                    x = 0;
                    y = 0;
                    imgWidth = width;
                    imgHeight = height;
                    break;
                case "stretch":
                    x = marginValue;
                    y = marginValue;
                    imgWidth = width - 2 * marginValue;
                    imgHeight = height - 2 * marginValue;
                    break;
                default:
                    break;
            }

            // ✅ must specify image type — usually 'JPEG' or 'PNG'
            const imgType = photo.type.includes('png') ? 'PNG' : 'JPEG';
            doc.addImage(base64, imgType, x, y, imgWidth, imgHeight);
        }

        doc.save("photos.pdf");
    };

    return (
        <div className="container mt-4">
            <div className="row">
                <div className="col-lg-7 offset-md-3 mb-4">
                    <h2>Image To PDF</h2>
                    <hr />

                    <Form.Group>
                        <Form.Control
                            multiple
                            type="file"
                            name="photo"
                            onChange={changePhoto}
                            accept="image/png, image/jpeg, image/jpg"
                        />
                    </Form.Group>

                    <Form.Group>
                        <Form.Label>Paper Size</Form.Label>
                        <Form.Control
                            as="select"
                            value={paperSize}
                            onChange={(e) => setPaperSize(e.target.value)}
                        >
                            <option value="a4">A4</option>
                            <option value="letter">Letter</option>
                            <option value="legal">Legal</option>
                            <option value="executive">Executive</option>
                        </Form.Control>
                    </Form.Group>

                    <Form.Group>
                        <Form.Label>Margin Size</Form.Label>
                        <Form.Control
                            as="select"
                            value={margin}
                            onChange={(e) => setMargin(e.target.value)}
                        >
                            <option value="normal">Normal</option>
                            <option value="narrow">Narrow</option>
                            <option value="modarate">Modarate</option>
                        </Form.Control>
                    </Form.Group>

                    <Form.Group>
                        <Form.Label>Image Position</Form.Label>
                        <Form.Control
                            as="select"
                            value={imagePosition}
                            onChange={(e) => setImagePosition(e.target.value)}
                        >
                            <option value="top">Top</option>
                            <option value="center">Center</option>
                            <option value="bottom">Bottom</option>
                            <option value="cover">Cover</option>
                            <option value="stretch">Stretch</option>
                        </Form.Control>
                    </Form.Group>
                </div>

                <div className="col-lg-2 offset-md-3 mb-4">
                    <Button
                        className="mt-5"
                        variant="primary"
                        onClick={pdfGenerate}
                        disabled={photos.length === 0}
                    >
                        Download PDF
                    </Button>
                </div>

                <div className="col-lg-3 offset-md-3">
                    {photos.map((photo, index) => (
                        <div key={index}>
                            <img
                                src={URL.createObjectURL(photo)}
                                alt=""
                                width={250}
                                height={250}
                                className="rounded-circle shadow image-fit"
                            />
                            <br />
                            <button
                                type="button"
                                className="btn btn-secondary btn-lg"
                                onClick={() => removePhoto(index)}
                            >
                                Remove
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default ImgToPdf;
