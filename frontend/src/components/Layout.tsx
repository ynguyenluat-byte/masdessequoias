import React from 'react';

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    return (
        <div>
            <header>
                <h1>Mas des Sequoias</h1>
                {/* Add navigation links here */}
            </header>
            <main>{children}</main>
            <footer>
                <p>&copy; {new Date().getFullYear()} Mas des Sequoias. All rights reserved.</p>
            </footer>
        </div>
    );
};

export default Layout;