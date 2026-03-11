import React from 'react';
import { createBrowserRouter } from "react-router-dom";
import RootLayout from "./RootLayout";
import AddEvent from './components/AddEvent';
import UpdateEvent from './components/UpdateEvent';

const Home = React.lazy(() => import("./pages/Home"));
const About = React.lazy(() => import("./pages/About"));
const EventList = React.lazy(() => import("./components/EventList"));
const EventDetails = React.lazy(() => import("./components/EventDetails"));
const NotFound = React.lazy(() => import("./components/NotFound"));

const homeLoader = () => {
    return "message from loader";
}

export const router = createBrowserRouter([
    {
        path: "/",
        element: <RootLayout />,
        errorElement: <React.Suspense fallback={<div>Loading...</div>}><NotFound /></React.Suspense>,
        children: [
            { 
                index: true, 
                element: <Home />,
                loader: homeLoader
            },
            {
                path: "events",
                children: [
                    {
                        index: true,
                        element: <EventList />
                    },
                    {
                        path:"add",
                        element: <AddEvent/>
                    }, 
                    {
                        path:"update/:id",
                        element: <UpdateEvent/>
                    },
                    {
                        path: ":name",
                        element: <EventDetails />
                    }
                ]
            },
            { 
                path: "about", 
                element: <About /> 
            },
            {
                path: "*",
                element: <NotFound />
            }
        ]
    }
]);