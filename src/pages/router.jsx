
import { createBrowserRouter , RouterProvider} from "react-router-dom";
import Hoot from "./hoot/hoot";
import Stats from "./hoot/stats";
import Profile from "./hoot/profile";
import Card from "./hoot/card";

import View from "../View";

const router = createBrowserRouter([
    {
        path: "/",
        element: <View/>,
        children: [
            {
                index: true,
                element: <Hoot/>
            },
            {
                path: "/estadisticas",
                element: <Stats/>
            },
            {
                path: "/tarjeta",
                element: <Card/>
            },
            {             
                path: "/perfil",
                element: <Profile/>
            }
        ]
    }
])

export default function Router(){
    return <RouterProvider router={router}/>
}