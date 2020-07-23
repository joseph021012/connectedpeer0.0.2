import React, { Component } from 'react';
import { Redirect, Route } from "react-router-dom";

import "../App.css";

import api from '../api';

import Navbar from "./layout/Navbar"
import Dashboard from './Dashboard';
import UpdateUser from './UpdateUser';

class Home extends Component {
  constructor() {
    super();

    this.state = {
      logged_in: true,
      user_data: {}
    };
  }

  async componentDidMount() {
    api.getLoggedIn().then(json => this.setState({logged_in: json}));
    api.getUser().then(json => this.setState({user_data: json}));
  }

  render() {
    if (!this.state.logged_in) return <Redirect to={{pathname: "/"}}/>
    return (
      <div>
        <Navbar
            user_data={this.state.user_data}
        />
        <Route exact path="/home" render={() =>(
          <Dashboard
            user_data={this.state.user_data}
          />
        )} />
        <Route path="/home/update" render={() =>(
          <UpdateUser
            user_data={this.state.user_data}
          />
        )}/>
      </div>
    );
  }
}

export default Home;
