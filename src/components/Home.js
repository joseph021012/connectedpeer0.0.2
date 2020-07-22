import React, { Component } from 'react';
import { Switch, Route } from "react-router-dom";

import "../App.css";

import api from '../api';

import Navbar from "./layout/Navbar"
import Dashboard from './layout/Dashboard';
import UpdateUser from './layout/UpdateUser';
import { Redirect } from "react-router-dom";

class Home extends Component {
  constructor() {
    super();

    this.state = {
      waiting: true,
      user_data: []
    };
  }

  componentDidMount() {
    api.getUser().then(json => this.setState({user_data: json})).then(this.setState({waiting: false}));
  }

  render() {
    if (this.state.waiting) return null;
    else {
      return (
        <div>
          <Navbar
              user_data={this.state.user_data}
          />
          <Route exact path="/Home" render={() =>(
            <Dashboard
              user_data={this.state.user_data}
            />
          )} />
          <Route path="/Home/update" render={() =>(
            <UpdateUser
              user_data={this.state.user_data}
            />
          )}/>
        </div>
      );
    }
  }
}

export default Home;
