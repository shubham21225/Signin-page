

import React, { useState } from 'react';
import Page1 from './pages/Page1';
import Page2 from './pages/Page2';
import Page3 from './pages/Page3';
import Page4 from './pages/Page4';

const App = () => {
  const [currentPage, setCurrentPage] = useState(1);

  return (
    <div className="flex flex-col items-center justify-center h-screen w-full gap-5  ">
      
      {/* Navigation Buttons */}
      <div className="flex gap-4 mb-6 absolute right-15 bottom-0 ">
        <button onClick={() => setCurrentPage(1)} className="px-4 py-2 bg-blue-500 text-white rounded">Page 1</button>
        <button onClick={() => setCurrentPage(2)} className="px-4 py-2 bg-green-500 text-white rounded">Page 2</button>
        <button onClick={() => setCurrentPage(3)} className="px-4 py-2 bg-purple-500 text-white rounded">Page 3</button>
        <button onClick={() => setCurrentPage(4)} className="px-4 py-2 bg-red-500 text-white rounded">Page 4</button>
      </div>

      {/* Render Pages Dynamically */}
      <div>
        {currentPage === 1 && <Page1 setCurrentPage={setCurrentPage}  />}
        {currentPage === 2 && <Page2 setCurrentPage={setCurrentPage} />}
        {currentPage === 3 && <Page3 setCurrentPage={setCurrentPage} />}
        {currentPage === 4 && <Page4 setCurrentPage={setCurrentPage} />}
      </div>
    </div>
  );
};

export defaclt App;
