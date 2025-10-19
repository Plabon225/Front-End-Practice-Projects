import React from 'react';
import {Button, Card, Col, Form, Row, Tab, Tabs} from "react-bootstrap";
import axios from 'axios';
import ReactJson from "@uiw/react-json-view"

const Postman = () => {

    const [url, setUrl] = React.useState('');
    const [method, setMethod] = React.useState('GET');
    const [headers, setHeaders] = React.useState('');
    const [body, setBody] = React.useState('');
    const [contentType, setContentType] = React.useState('JSON');
    const [authType, setAuthType] = React.useState('noAuth');
    const [bearerToken, setBearerToken] = React.useState('');
    const [basicAuth, setBasicAuth] = React.useState({username: '', password: ''});
    const [customAuth, setCustomAuth] = React.useState({header: '', value: ''});
    const [response, setResponse] = React.useState(null);
    const [responseHeaders, setResponseHeaders] = React.useState(null);
    const [error, setError] = React.useState(null);
    const [reqestTab, setRequestTab] = React.useState('content');
    const [resultTab, setResultTab] = React.useState('response');
    const [status, setStatus] = React.useState('');
    const [time, setTime] = React.useState('');
    const [size, setSize] = React.useState('');

    const handleSendRequest = async (e) => {
        e.preventDefault();
        const startTime = Date.now();
        try {
            let parsedHeaders = headers ? JSON.parse(headers) : {};
            switch (contentType) {
                case 'FORM_URLENCODE':
                    parsedHeaders['Content-Type'] = 'application/x-www-form-urlencoded';
                    break;
                case 'JSON':
                    parsedHeaders['Content-Type'] = 'application/json';
                    break;
                case 'HTML':
                    parsedHeaders['Content-Type'] = 'text/html';
                    break;
                case 'XML':
                    parsedHeaders['Content-Type'] = 'application/xml';
                    break;
                case 'TEXT':
                    parsedHeaders['Content-Type'] = 'text/plain';
                    break;
                    default:
                    break;
            }

            switch (authType) {
                case "bearerToken":
                    parsedHeaders['Authorization'] = `Bearer ${bearerToken}`;
                    break;
                case  "basicAuth":
                    parsedHeaders['Authorization'] = "Basic " + btoa(`${basicAuth.username}:${basicAuth.password}`);
                    break;
                case "customAuth":
                    parsedHeaders[customAuth.header] = customAuth.value;
                    break;
                    default:
                    break;
            }

            const options = {
                method,
                url,
                headers: parsedHeaders,
                data: ["POST", "PUT", "PATCH"].includes(method) ? body : undefined
            };

            const res = await axios(options);
            const endTime = Date.now();
            setResponse(res.data);
            setResponseHeaders(res.headers);
            setStatus(`${res.status}`);
            setTime(`${endTime - startTime} ms`);
            setSize(`${JSON.stringify(res.data).length / 1024} kb`);
            setError(null);
            setResultTab('response');

        }catch (error) {
            const endTime = Date.now();
            setResponse(null);
            setResponseHeaders(null);
            setStatus(`${error?.response?.status}`);
            setTime(`${endTime - startTime} ms`);
            setSize('0 kb');
            setError(error?.message);
            setResultTab('error');
        }
    }
    const formattedRequest = () => {
        try {
            const parsedHeaders = headers ? JSON.parse(headers) : {};
            const headerLines = Object.entries(parsedHeaders).map(([key, value]) => `${key}: ${value}`);
            const requestLine = `${method} ${url} HTTP/1.1`;
            return [requestLine, ...headerLines].join('\n');
        }catch (error) {
            return '';
        }
    }


    return (
        <div className="container ">
            <h1 className="text-center my-4">React ReqBin</h1>
            <Form>
                <Row className="justify-content-center mb-3">
                    <Col md={8}>
                        <Form.Control type="url" placeholder="https://example.com" value={url} onChange={(e) => setUrl(e.target.value)} />
                    </Col>
                    <Col md={2}>
                        <Form.Select value={method} onChange={(e) => setMethod(e.target.value)}>
                            <option value='GET'>GET</option>
                            <option value='POST'>POST</option>
                            <option value='PUT'>PUT</option>
                            <option value='DELETE'>DELETE</option>
                            <option value='PATCH'>PATCH</option>
                            <option value='HEAD'>HEAD</option>
                            <option value='OPTIONS'>OPTIONS</option>
                        </Form.Select>
                    </Col>
                    <Col md={2}>
                        <Button type='submit' variant='primary' onClick={handleSendRequest}>Send</Button>
                    </Col>
                </Row>

                <Row className="mb-3">
                    <Tabs activeKey={reqestTab} onSelect={(k) => setRequestTab(k)} className="mb-3">

                        <Tab eventKey="content" title="Content">

                            {(method === 'POST' || method === 'PUT' || method === 'PATCH') && (
                                <>
                                <Form.Group className="mt-3">
                                    <Form.Label>Content Type</Form.Label>
                                    <Form.Select value={contentType} onChange={(e) => setContentType(e.target.value)}>
                                        <option value='FORM_URLENCODE'>
                                            Form URL Encoded (application/x-www-form-urlencoded)
                                        </option>
                                        <option value='JSON'>JSON (application/json)</option>
                                        <option value='HTML'>HTML (text/html)</option>
                                        <option value='XML'>XML (application/xml)</option>
                                        <option value='TEXT'>Text (text/plain)</option>
                                        <option value='CUSTOM'>CUSTOM</option>
                                    </Form.Select>
                                </Form.Group>

                            <Form.Group className="mt-3">
                                <Form.Label>Body</Form.Label>
                                <Form.Control as="textarea" rows={3} placeholder='{"key":"value"}'
                                 value={body}
                                 onChange={(e) => setBody(e.target.value)}
                                />
                            </Form.Group>
                                </>
                            )}
                        </Tab>

                        <Tab eventKey='authorization' title='Authorization'>
                            <Form.Group className="mt-3">
                                <Form.Check
                                 type='radio'
                                 name='authOption'
                                 id='noAuth'
                                 label='No Auth'
                                 value='noAuth'
                                 onChange={(e) => setAuthType(e.target.value)}
                                />

                                <Form.Check
                                    type='radio'
                                    name='authOption'
                                    id='bearerToken'
                                    label='Bearer Token'
                                    value='bearerToken'
                                    onChange={(e) => setAuthType(e.target.value)}
                                />

                                {authType === 'bearerToken' && (
                                    <Form.Group className='mt-3'>
                                        <Form.Label>Token</Form.Label>
                                        <Form.Control
                                            type='text'
                                            value={bearerToken}
                                            onChange={(e) => setBearerToken(e.target.value)}
                                        />
                                    </Form.Group>
                                )}

                                <Form.Check
                                    type='radio'
                                    name='authOption'
                                    id='basicAuth'
                                    label='Basic Auth'
                                    value='basicAuth'
                                    checked={authType === 'basicAuth'}
                                    onChange={(e) => setAuthType(e.target.value)}
                                />

                                {authType === 'basicAuth' && (
                                    <>
                                        <Form.Group className='mt-3'>
                                            <Form.Label>Username</Form.Label>
                                            <Form.Control type='text'
                                             value={basicAuth.username}
                                             onChange={(e) => setBasicAuth({...basicAuth, username: e.target.value})}
                                            />
                                        </Form.Group>
                                        <Form.Group className='mt-3'>
                                            <Form.Label>Password</Form.Label>
                                            <Form.Control type='password'
                                                value={basicAuth.password}
                                                onChange={(e) => setBasicAuth({...basicAuth, password: e.target.value})}
                                            />
                                        </Form.Group>
                                    </>
                                )}

                                <Form.Check
                                    type='radio'
                                    name='authOption'
                                    id='customAuth'
                                    label='Custom Auth'
                                    value='customAuth'
                                    onChange={(e) => setAuthType(e.target.value)}
                                />

                                {authType === 'customAuth' && (
                                    <>
                                        <Form.Group className='mt-3'>
                                            <Form.Label>Header</Form.Label>
                                            <Form.Control type='text'
                                                          value={basicAuth.header}
                                                          onChange={(e) => setCustomAuth({...customAuth, header: e.target.value})}
                                            />
                                        </Form.Group>
                                        <Form.Group className='mt-3'>
                                            <Form.Label>Value</Form.Label>
                                            <Form.Control type='password'
                                                          value={basicAuth.value}
                                                          onChange={(e) => setCustomAuth({...customAuth, value: e.target.value})}
                                            />
                                        </Form.Group>
                                    </>
                                )}

                            </Form.Group>
                        </Tab>

                        <Tab title="Headers" eventKey="headers">
                            <Form.Group className="mt-3">
                                <Form.Label>Headers</Form.Label>
                                <Form.Control
                                    as="textarea"
                                    rows={10}
                                    placeholder='{"Content-Type": "applicationjson"}'
                                    value={headers}
                                    onChange={(e) => setHeaders(e.target.value)}
                                />
                            </Form.Group>
                        </Tab>

                        <Tab title="Raw" eventKey="raw">
                            <Form.Group className="mt-3">
                                <Form.Label>Raw Request</Form.Label>
                                <Form.Control
                                    as="textarea"
                                    rows={10}
                                    readOnly
                                    value={formattedRequest()}
                                />
                            </Form.Group>
                        </Tab>
                    </Tabs>
                </Row>
            </Form>
            <hr/>

            <h5 className='d-flex mb-3 py-1'>
                <span className='text-muted'>Status: </span>
                <span className='ml-2' style={{color: "#278800"}}> {status}</span>
                <span className='text-muted ml-3 ms-2'>Time: </span>
                <span className='ml-2' style={{color: "#278800"}}> {time}</span>
                <span className='text-muted ml-3 ms-2'>Size: </span>
                <span className='ml-2' style={{color: "#278800"}}> {size}</span>
            </h5>

            <Tabs className="mt-4" activeKey={resultTab} onSelect={(k) => setResultTab(k)}>
                <Tab eventKey='response' title='Response'>
                    {/*{response && <ReactJson value={response} dark={true} />}*/}
                    {response && (
                        <ReactJson
                            value={response}
                            style={{
                                backgroundColor: "#1a1a1a",     // ডার্ক ব্যাকগ্রাউন্ড
                                color: "#f8f8f2",               // ডিফল্ট টেক্সট রঙ
                                fontFamily: "JetBrains Mono, monospace",
                                fontSize: "14px",
                                padding: "15px",
                                borderRadius: "10px",
                                lineHeight: "1.6",
                                boxShadow: "0 0 10px rgba(0,0,0,0.5)",
                            }}
                            theme={{
                                base00: "#1a1a1a",   // ব্যাকগ্রাউন্ড
                                base01: "#262626",   // ব্লক সেপারেশন
                                base02: "#333333",
                                base03: "#444444",
                                base04: "#b0bec5",   // কমেন্ট বা নরম টেক্সট
                                base05: "#f8f8f2",   // সাধারণ টেক্সট
                                base06: "#ffffff",
                                base07: "#ffffff",
                                base08: "#ff79c6",   // স্ট্রিং রঙ
                                base09: "#f1fa8c",   // নাম্বার
                                base0A: "#50fa7b",   // বুলিয়ান true/false
                                base0B: "#8be9fd",   // key রঙ
                                base0C: "#bd93f9",   // nested object key
                                base0D: "#ffb86c",   // array key
                                base0E: "#ff5555",   // error বা exception
                                base0F: "#ff79c6",   // string highlight
                            }}
                        />
                    )}


                </Tab>
                <Tab eventKey='headers' title='Headers'>
                    {/*{responseHeaders && <ReactJson value={responseHeaders} dark={true} />}*/}
                    {responseHeaders && (
                        <ReactJson
                            value={responseHeaders}
                            style={{
                                backgroundColor: "#1a1a1a",     // ডার্ক ব্যাকগ্রাউন্ড
                                color: "#f8f8f2",               // ডিফল্ট টেক্সট রঙ
                                fontFamily: "JetBrains Mono, monospace",
                                fontSize: "14px",
                                padding: "15px",
                                borderRadius: "10px",
                                lineHeight: "1.6",
                                boxShadow: "0 0 10px rgba(0,0,0,0.5)",
                            }}
                            theme={{
                                base00: "#1a1a1a",   // ব্যাকগ্রাউন্ড
                                base01: "#262626",   // ব্লক সেপারেশন
                                base02: "#333333",
                                base03: "#444444",
                                base04: "#b0bec5",   // কমেন্ট বা নরম টেক্সট
                                base05: "#f8f8f2",   // সাধারণ টেক্সট
                                base06: "#ffffff",
                                base07: "#ffffff",
                                base08: "#ff79c6",   // স্ট্রিং রঙ
                                base09: "#f1fa8c",   // নাম্বার
                                base0A: "#50fa7b",   // বুলিয়ান true/false
                                base0B: "#8be9fd",   // key রঙ
                                base0C: "#bd93f9",   // nested object key
                                base0D: "#ffb86c",   // array key
                                base0E: "#ff5555",   // error বা exception
                                base0F: "#ff79c6",   // string highlight
                            }}
                        />
                    )}


                </Tab>
                <Tab eventKey='error' title='Error'>
                    {error && <ReactJson value={error} dark={true} />}
                </Tab>
                <Tab eventKey='raw' title='Raw'>
                    {response && (
                        <Card>
                            <Card.Body>
                                <pre>{JSON.stringify(response, null, 2)}</pre>
                            </Card.Body>
                        </Card>
                    )}
                </Tab>
            </Tabs>
        </div>
    );
};

export default Postman;