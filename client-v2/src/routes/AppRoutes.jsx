
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import StudentRegister from '../pages/StudentRegister';
import NotFound from '../pages/NotFound';

export default function AppRoutes(){
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<StudentRegister/>}/>
        <Route path="*" element={<NotFound/>}/>
      </Routes>
    </BrowserRouter>
  );
}
