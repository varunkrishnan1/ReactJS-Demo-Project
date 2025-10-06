import React from "react";
import "./Intro.css";
const Routing = () => {
  return (
    <div className="ms-3 mt-3">
      <h1 className="head2">Routing in React JS</h1>
      <br></br>
      <p className="para1">
        Routing in React JS refers to the process of navigating between
        different pages or views in a single-page application (SPA) without
        reloading the whole page.<br></br>
        Unlike traditional websites where each page reloads from the server,
        React updates only the UI components that need to change, giving a
        faster and smoother user experience.
      </p>
      <br></br>
      <h2 className="head2">Why is Routing Important?</h2>
      <br></br>
      <p className="para1">
        • Provides a multi-page feel in a single-page application.<br></br>•
        Allows users to navigate seamlessly between pages like Home, About,
        Contact, etc.<br></br>• Helps in organizing UI components into separate
        routes for better maintainability.<br></br>• Supports dynamic URLs,
        enabling pages like product details or user profiles.
      </p>
      <br></br>
      <h2 className="head2">React Router</h2>
      <br></br>
      <p className="para1">
        React uses the react-router-dom library to implement routing in web
        applications.<br></br>
        Key Features of React Router: <br></br>
        • Declarative Routing: You define routes
        as part of the UI.<br></br>• Nested Routes: Routes can be nested to
        represent complex UI structures.<br></br>• Dynamic Routing: Supports
        URLs with parameters, like /products/:id.<br></br>• Navigation
        Components: "Link" and "NavLink" allow navigation without page reloads.
      </p>
      <br></br>
      <h2 className="head2">Components Involved in Routing</h2>
      <br></br>
      <p className="para1">
        • BrowserRouter: Wraps the app and enables routing.<br></br>• Routes /
        Route: Define paths and the components to render.<br></br>• Link /
        NavLink: Navigate between different routes.<br></br>• Outlet: Used for
        nested routes to render child components.
      </p>
      <br></br>
      
    </div>
  );
};

export default Routing;
