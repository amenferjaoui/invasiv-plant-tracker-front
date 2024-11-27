import "leaflet/dist/leaflet.css";
import { Map } from "./components/Map";
import {
  createBrowserRouter,
  Navigate,
  RouterProvider,
} from "react-router-dom";
import { CameraCapture } from "./components/CameraCpture";

const router = createBrowserRouter([
  {
    element: <CameraCapture></CameraCapture>,
    index: true,
    path: "/capture_photo",
  },
  {
    path: "/",
    element: <Navigate to={"./capture_photo"}></Navigate>,
  },
  {
    path : "/cartographie" , 
    element : <Map></Map>
  }
]);

function App() {
  return (
    <>
      <RouterProvider router={router}></RouterProvider>
    </>
  );
}

export default App;
