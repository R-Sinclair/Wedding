import WeddingWebsite from './Page.jsx';
import { ToastContainer } from "react-toastify";
import { BrowserRouter, Routes, Route } from 'react-router-dom';


function App(){
return (
  <BrowserRouter>
        <Routes>
          <Route index element={<WeddingWebsite/>}></Route>
        </Routes>
        <ToastContainer />
      </BrowserRouter>
      
) 
}export default App
