import React, { Component } from 'react';
import { Redirect, Route } from "react-router-dom";

import "../App.css";

import api from '../api';

import Navbar from "./layout/Navbar"
import Dashboard from './layout/Dashboard';
import UpdateUser from './layout/UpdateUser';

class Home extends Component {
  constructor() {
    super();

    this.state = {
      waiting: true,
      logged_in: true,
      user_data: []
    };
  }

  async componentDidMount() {
    await api.getLoggedIn().then(json => this.setState({logged_in: json}));
    api.getUser().then(json => this.setState({user_data: json})).then(this.setState({waiting: false}));
  }

  render() {
    if (this.state.waiting) return null;
    else {
      if (!this.state.logged_in) return <Redirect to={{pathname: "/"}}/>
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
