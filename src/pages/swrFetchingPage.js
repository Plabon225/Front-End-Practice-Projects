import React, {useState} from 'react';
import useSWR from "swr";
import {Alert, Button, Spinner, Table} from "react-bootstrap";
const fatcher = (url) => fetch(url).then((res) => res.json());

const SwrFetchingPage = () => {

    const [page, setPage] = useState(1);
    const limit = 10;

    const { data, error } = useSWR(
        'https://jsonplaceholder.typicode.com/posts',
        fatcher
    );

    if (error) {
        return (
            <div className="d-flex justify-content-center mt-4">
                <Alert variant="danger" severity="error">Failed o load. please try again later.</Alert>
            </div>
        )
    }

    if (!data) {
        return (
            <div className="d-flex justify-content-center mt-4">
                <Spinner animation="border" role="status">
                    <span className="visually-hidden"></span>
                </Spinner>
            </div>
        )
    }
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;
    const paginatedData = data.slice(startIndex, endIndex);
    const totalPages = Math.ceil(data.length / limit);
    console.log(data);

    return (
        <div className="container py-5">
            <h1 className="text-center">{data.title}</h1>

            <Table striped bordered hover>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Title</th>
                    </tr>
                </thead>
                <tbody>
                    {paginatedData.map((post, index) => (
                        <tr key={index}>
                            <td>{post.id}</td>
                            <td>{post.title}</td>
                        </tr>
                    ))}
                </tbody>
            </Table>
            <div className="d-flex justify-content-between">
                <Button variant='secondary'
                        onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
                        disabled={page === 1}
                >
                    Previous
                </Button>
                <span >
                    page {page} of {totalPages}{""}
                </span>
                <Button variant='secondary'
                        onClick={() => setPage((prev) => Math.min(prev + 1, totalPages))}
                        disabled={page === totalPages}
                    >
                    Next
                </Button>
            </div>
        </div>
    );
};

export default SwrFetchingPage;