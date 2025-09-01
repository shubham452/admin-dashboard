import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Dashboard from '../src/pages/Dashboard';
import Orders from '../src/pages/Orders';
import Customers from '../src/pages/Customers';
import Employees from '../src/pages/Employees';
import Sales from '../src/pages/Sales';

import Sidebar from '../src/components/Sidebar';

function App() {
  return (
    <BrowserRouter>
      {/* Full Layout Wrapper */}
      <div
        className="flex min-h-screen"
        style={{
          background: 'linear-gradient(to bottom, #57C785, #EDDD53)',
        }}
      >
        {/* Sidebar on the LEFT (static width) */}
        <Sidebar />

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col overflow-x-hidden">
          <div className="p-6 flex-1">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/orders" element={<Orders />} />
              <Route path="/sales" element={<Sales />} />
              <Route path="/customers" element={<Customers />} />
              <Route path="/employees" element={<Employees />} />
              
            </Routes>
          </div>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;
