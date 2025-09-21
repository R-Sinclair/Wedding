import WeddingWebsite from './Page.jsx';
import VillaCR from './VillaCR.jsx';
import { ToastContainer } from "react-toastify";
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Hotels from './Hotels.jsx';
import Villa3 from './Villa3.jsx';
import Villa2 from './Villa2.jsx';
import Villa4 from './Villa4(InayaSide).jsx';
import Venue from './Venue.jsx';


function App(){
return (
  <BrowserRouter>
        <Routes>
          <Route index element={<WeddingWebsite/>}></Route>
          <Route path={'/VillaCR'} element={<VillaCR/>}></Route>
          <Route path={'/Villa3'} element={<Villa3/>}></Route>
          <Route path={'/Villa2'} element={<Villa2/>}></Route>
          <Route path={'/Villa4'} element={<Villa4/>}></Route>
          <Route path={'/Hotels'} element={<Hotels/>}></Route>
          <Route path={'/Venue'} element={<Venue/>}></Route>
        </Routes>
        <ToastContainer />
      </BrowserRouter>
      
) 
}export default App
