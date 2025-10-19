import React from 'react';
import CounterPage from "./pages/counterPage";
import TodoPage from "./pages/todoPage";
import QrPage from "./pages/QrPage";
import Layout from "./assets/Layout/layout";
import MideaPlayer from "./components/Midea/MideaPlayer";
import MideaPage from "./pages/mideaPage";
import PaginationPage from "./pages/PaginationPage";
import RechartsPage from "./pages/RechartsPage";
import WebCamPage from "./pages/webCamPage";
import ImgToPdf from "./pages/imgToPdf";
import ExcelReaderPage from "./pages/excelReaderPage";
import ImageCompressor from "./pages/imageCompressor";
import CodeEditorPage from "./pages/CodeEditorPage";
import ApiTesterPage from "./pages/ApiTesterPage";
import SwrFetchingPage from "./pages/swrFetchingPage";
import ImageToBase64 from "./pages/imageToBase64";

const App = () => {
    return (
        <div>
            <Layout>
                {/*<CounterPage/>*/}
                {/*<TodoPage/>*/}
                {/*<QrPage/>*/}
                {/*<MideaPage/>*/}
                {/*<PaginationPage/>*/}
                {/*<RechartsPage/>*/}
                {/*<WebCamPage/>*/}
                {/*<ImgToPdf/>*/}
                {/*<ExcelReaderPage/>*/}
                {/*<ImageCompressor/>*/}
                {/*<CodeEditorPage/>*/}
                {/*<ApiTesterPage/>*/}
                {/*<SwrFetchingPage/>*/}
                <ImageToBase64/>
            </Layout>
        </div>
    );
};

export default App;