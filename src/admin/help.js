import React from 'react';
import ReactDOM from 'react-dom';
import './help.scss';
import AppContainer from './Index';

document.addEventListener('DOMContentLoaded', () => {

    const helpEl = document.getElementById('bplAdminHelpPage');
    if (!helpEl) {
        return;
    }

    try {
        // eslint-disable-next-line react/no-deprecated
        ReactDOM.render(<AppContainer version={helpEl.dataset.version} />, helpEl);
        // createRoot(helpEl).render(<AppContainer version={helpEl.dataset.version} />);
    } catch (error) {
        // console.error("ReactDOM Error:", error);
    }
});
