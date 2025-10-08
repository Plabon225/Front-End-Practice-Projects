import React, {useEffect} from 'react';
import {Container} from "react-bootstrap";
import ReactPaginate from "react-paginate";

const PaginationPage = () => {

    const [posts, setPosts] = React.useState([]);
    const [currentPage, setCurrentPage] = React.useState([]);
    const [pageCount, setPageCount] = React.useState(0);
    const limit = 10;

    useEffect(() => {
        const fetchPosts = async () => {
            const res = await fetch('https://jsonplaceholder.typicode.com/posts');
            const data = await res.json();
            setPosts(data);
            setPageCount(Math.ceil(data.length / limit));
            setCurrentPage(data.slice(0,limit));
        }
        fetchPosts();
    },[]);

    const handlePageClick = (event) => {
        const selectedPage = event.selected;
        const offset = selectedPage * limit;
        const newPageData = posts.slice(offset, offset + limit);
        setCurrentPage(newPageData);
    }

    return (
        <div className="container mt-4">
            <h1 className="text-center mb-4">Paginated Posts</h1>
            <table className='table table-striped table-bordered mb-4'>
                <thead>
                <tr>
                    <th>ID</th>
                    <th>Title</th>
                    <th>Body</th>
                </tr>
                </thead>
                <tbody>

                {
                    currentPage.map((post, postIndex) => (
                        <tr key={postIndex}>
                            <td>{post.id}</td>
                            <td>{post.title}</td>
                            <td>{post.body}</td>
                        </tr>
                    ))
                }

                </tbody>
            </table>

            <div className="d-flex justify-content-center mt-4">
                <ReactPaginate previousLabel={"previous"}
                    nextLabel={"next"}
                    breakLabel="..."
                               pageCount={pageCount}
                               marginPagesDisplayed={2}
                               pageRangeDisplayed={3}

                    onPageChange={handlePageClick}
                               containerClassName={"pagination"}
                    activeClassName={"active"}
                               pageClassName={"page-item"}
                               pageLinkClassName={"page-link"}
                               previousClassName={"page-item"}
                               nextClassName={"page-item"}
                               breakClassName={"page-item"}
                               previousLinkClassName={"page-link"}
                                 nextLinkClassName={"page-link"}
                                 breakLinkClassName={"page-link"}

                    renderOnZeroPageCount={null}
                />
            </div>

        </div>
    );
};

export default PaginationPage;