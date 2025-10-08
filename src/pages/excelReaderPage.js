import React from 'react';
import {Alert, Col, Container, Form, Row, Table} from "react-bootstrap";
import * as XLSX from 'xlsx';

const ExcelReaderPage = () => {

    const [data, setData] = React.useState();
    const [error, setError] = React.useState(null);
    const handleFileUpload = async (event) => {
        const file = event.target.files[0];
        if (file) {
             try{
                 const arrayBuffer = await file.arrayBuffer();
                 const woekbook = XLSX.read(arrayBuffer, {type: 'array'});
                 const sheetName = woekbook.SheetNames[0];
                 const worksheet = woekbook.Sheets[sheetName];
                 const jsonData = XLSX.utils.sheet_to_json(worksheet);
                 setData(jsonData);
                 setError(null);
             }catch (error) {
                 setError("Failed to read excel file. Please ensure the file is valid.");
                    setData([]);
             }
        }
    }
    console.log(data);

    return (
        <Container>
            <Row className="my-4">
                <Col>
                    <Form.Group controlId='formFile' className="mb-3">
                        <Form.Label>Excel File Reader</Form.Label>
                        <hr/>
                        <Form.Control
                            type='file'
                            accept=".xls, .xlsx"
                            onChange={handleFileUpload}
                        />
                    </Form.Group>
                    {error && <Alert variant='danger'>{error}</Alert>}
                    {data && data.length > 0 && (
                        <Table striped bordered hover responsive>
                            <thead>
                            <tr>
                                {Object.keys(data[0]).map((key) => (
                                    <th key={key}>{key}</th>
                                ))}
                            </tr>
                            </thead>
                            <tbody>
                            {data.map((row, index) => (
                                <tr key={index}>
                                    {Object.values(row).map((value, i) => (
                                        <td key={i}>{value}</td>
                                    ))}
                                </tr>
                            ))}
                            </tbody>
                        </Table>
                    )}
                </Col>
            </Row>
        </Container>
    );
};

export default ExcelReaderPage;