import React, { Component } from "react";
import "./App.css";
import 'materialize-css/dist/css/materialize.min.css';

import { Switch, Route } from 'react-router-dom';


import Home from "./components/Home";
import Login from "./components/Login";
import Error404 from "./components/Error404";

class App extends Component {
  render() {
    return (
      <Switch>
        <Route exact path="/" component={Login} />
        <Route path="/Home" component={Home} />
        <Route path="/:id" component={Error404} />
      </Switch>
    );
  }
}

export default App;
