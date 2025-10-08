import React, { useState } from "react";
import ReactPlayer from "react-player";

const MideaPage = () => {
    const [url, setUrl] = useState("https://www.w3schools.com/html/mov_bbb.mp4");
    const [input, setInput] = useState(url);

    return (
        <div style={{ maxWidth: "800px", margin: "auto" }}>
            <h1 className="fw-bold">মিডিয়া প্লেয়ার</h1>

            <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="ভিডিও URL লিখুন"
                style={{ width: "100%", padding: "8px", marginBottom: "10px" }}
            />
            <button onClick={() => setUrl(input)}>আপডেট ভিডিও</button>

            <div style={{ marginTop: "20px" }}>
                <ReactPlayer
                    src={url}
                    controls
                    width="100%"
                    height="400px"
                    config={{
                        youtube: {
                            color: 'white',
                        },
                    }}
                />

            </div>
        </div>
    );
};

export default MideaPage;
