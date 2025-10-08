import React from 'react';
import {Language_Versions} from "./Constants";
import {Button, ButtonGroup, Dropdown} from "react-bootstrap";
const languages = Object.entries(Language_Versions)

const LanguageSelector = ({language, onSelect}) => {
    return (
        <div className="ml-2 mb-3">
            <p className='mb-2' style={{fontSize: "1.25rem"}}>Language:</p>
            <Dropdown as={ButtonGroup}>
                <Button variant='secondary'>{language}</Button>
                <Dropdown.Toggle
                    split
                    variant="secondary"
                    id="dropdown-split-basic"
                />
                <Dropdown.Menu>
                    {languages.map(([lang, version]) => (
                        <Dropdown.Item
                            key={lang}
                            active={lang === language}
                            onClick={() => onSelect(lang)}
                        >
                            {lang}
                            <span style={{color: 'gray', fontSize: "0.875rem"}}>
                                ({version})
                            </span>
                        </Dropdown.Item>
                    ))}
                </Dropdown.Menu>
            </Dropdown>
        </div>
    );
};

export default LanguageSelector;