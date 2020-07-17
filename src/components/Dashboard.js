import React, { Component } from 'react';

import "../App.css";

import api from '../api';

import Navbar from "./layout/Navbar"
import Login from './layout/Login';

class Dashboard extends Component {
  constructor() {
    super();

    this.state = {
      waiting: true,
      dashboard_data: []
    };
  }

  componentDidMount() {
    api.getDashboard().then(json => this.setState({dashboard_data: json})).then(this.setState({waiting: false}));
  }

  render() {
    if (this.state.waiting) return null;
    else {
      return (
        <div>
          <Navbar
            dashboard_data={this.state.dashboard_data}
          />
          <Login
            dashboard_data={this.state.dashboard_data}
          />
        </div>
      );
    }
  }
}

export default Dashboard;
