import React from 'react';
import {Card} from "react-bootstrap";
import LineChart from "../components/Recharts/LineChart";
import BarChart from "../components/Recharts/BarChart";
import PieChart from "../components/Recharts/pieChart";
import AreaChart from "../components/Recharts/areaChart";

const RechartsPage = () => {
    return (
        <div className="container">

            <div className="row mt-4">
                <div className="col-md-6 offset-md-3">
                    <Card className='mb-4'>
                        <Card.Body>
                            <LineChart />
                        </Card.Body>
                    </Card>
                </div>
            </div>

            <div className="row mt-4">
                <div className="col-md-6 offset-md-3">
                    <Card className='mb-4'>
                        <Card.Body>
                            <BarChart />
                        </Card.Body>
                    </Card>
                </div>
            </div>

            <div className="row mt-4">
                <div className="col-md-6 offset-md-3">
                    <Card className='mb-4'>
                        <Card.Body>
                            <PieChart />
                        </Card.Body>
                    </Card>
                </div>
            </div>

            <div className="row mt-4">
                <div className="col-md-6 offset-md-3">
                    <Card className='mb-4'>
                        <Card.Body>
                            <AreaChart/>
                        </Card.Body>
                    </Card>
                </div>
            </div>

        </div>
    );
};

export default RechartsPage;