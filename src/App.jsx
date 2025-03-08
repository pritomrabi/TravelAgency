import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from "react-router-dom";
import Layout from "./Layout";
import Home from "./Component/Home";
import Service from "./Component/Service";
import Contact from "./Component/contact";
import WinterHoliday from "./Component/Page/HomePage/WinterHoliday";
import ExoticDestinations from "./Component/Page/HomePage/ExoticDestinations";

function App() {
  const router = createBrowserRouter(
    createRoutesFromElements(
      // <Route>
        <Route path="/" element={< Layout/>}>
          <Route index element={<Home/>}></Route>
          <Route path="/service" element={<Service/>}></Route>
          <Route path="/contact" element={<Contact/>}></Route>
          <Route path="/winter-holidays" element={<WinterHoliday/>}></Route>
          <Route path="/exotic-destinations" element={<ExoticDestinations/>}></Route>
      </Route>
    )
  );
  return <RouterProvider router={router} />
}

export default App
