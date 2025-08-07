import React from 'react';
import PhonePreview from './PhonePreview.jsx';
import MenuDisplay from '@/MenuDisplay.jsx';
import 'bootstrap/dist/css/bootstrap.min.css';

const PhoneContainer = ({ menu, loading }) => {
    return (
        <div className="d-flex justify-content-center align-items-center flex-grow-1">
            <PhonePreview>
                {/* Se pasa el estado 'loading' al MenuDisplay */}
                <MenuDisplay menu={menu} loading={loading} />
            </PhonePreview>
        </div>
    );
};

export default PhoneContainer;