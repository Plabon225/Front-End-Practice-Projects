import React from 'react';
import Postman from "../components/ApiTester/postman";

const ApiTesterPage = () => {
    return (
        <div className="container mt-3">
           <div className="row">
                <div className="col-md-12">
                    <Postman />
                </div>
           </div>
        </div>
    );
};

export default ApiTesterPage;