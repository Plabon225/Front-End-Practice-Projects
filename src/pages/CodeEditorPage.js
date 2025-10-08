import React from 'react';
import LanguageSelector from "../components/utils/LanguageSelector";
import {Code_Snippets} from "../components/utils/Constants";
import Editor from '@monaco-editor/react';
import Output from "../components/utils/output";

const CodeEditorPage = () => {

    const [language, setLanguage] = React.useState('Javascript');
    const [value, setValue] = React.useState('');
    const editorRef = React.useRef();

    const onMount = (editor) => {
        editorRef.current = editor;
        editor.focus()
    }

    const onSelect = (language) => {
        setLanguage(language);
        setValue(Code_Snippets[language]);
    }

    return (
        <div className="container">
            <div className="row">
                <div className="col-md-8">
                    <LanguageSelector language={language} onSelect={onSelect} />

                    <Editor
                        options={{
                            minimap: { enabled: false },
                        }}
                        height="80vh"
                        theme="vs-dark"
                        language={language}
                        defaultValue={Code_Snippets[language]}
                        onMount={onMount}
                        value={value}
                        onChange={(value) => setValue(value)}
                    />
                </div>
                <div className="col-md-4">
                    <Output editorRef={editorRef} language={language}/>
                </div>
            </div>
        </div>
    );
};

export default CodeEditorPage;