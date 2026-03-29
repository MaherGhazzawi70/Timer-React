import {BrowserRouter,Routes,Route} from "react-router-dom";
import Home from './pages/Startseite';
import About from './pages/Aboutme';
import Projects from './pages/Projects';
import Error  from './pages/Error';
import Contact  from './pages/Contact';
import '../src/styles/style.scss'

function App() {
 return (
   <BrowserRouter>
     <Routes>
       <Route path="/" element={<Home />} />
       <Route path="/about" element={<About />} />
       <Route path="/projects" element={<Projects />} />
       <Route path="/contact" element={<Contact />} />
       <Route path="*" element={<Error />} />
     </Routes>
   </BrowserRouter>
 );
 }
export default App
