import {createBrowserRouter,RouterProvider,Route,createRoutesFromElements} from "react-router-dom";
import RootLayout from "./layout/RootLayout";
import Home from "./pages/Home";
import About from "./pages/About";
import Products from "./pages/Products";
import ContactLayout from "./layout/ContactLayout";
import ContactInfo from "./Components/ContactInfo";   
import ContactForm from "./Components/ContactForm";   
import NotFound from "./Components/NotFound";
import JobsLayout from "./layout/JobsLayout";
import Jobs, { jobsLoader } from "./pages/Jobs";
import JobDetails, { JobDetailsLoader } from "./Components/JobDetails";
import Error from "./Components/Error";

  
  const router = createBrowserRouter(
    createRoutesFromElements(
      <Route path="/" element={<RootLayout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="products" element={<Products />} />
        <Route path="contact" element={<ContactLayout />}>
          <Route path="info" element={<ContactInfo />} />
          <Route path="form" element={<ContactForm />} />
        </Route>
        <Route path="jobs" element={<JobsLayout />} errorElement={<Error />}>
          <Route index element={<Jobs/>} loader={jobsLoader}/>
          <Route path=":id" element={<JobDetails/>} loader={JobDetailsLoader}  />
        </Route>
        <Route path="*"  element={<NotFound />} />
      </Route>
    )
  );
  
  function App() {
    return <RouterProvider router={router} />;
  }
  
  export default App;
  