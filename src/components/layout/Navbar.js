import React, { Component } from 'react';
import Sidebar from './Sidebar';

class Navbar extends Component {
  componentDidMount() {
    const M = window.M;
    document.addEventListener('DOMContentLoaded', function() {
      var elems = document.querySelectorAll('.sidenav');
      var instances = M.Sidenav.init(elems, {});
    });
  }
  
  render(){
    return (
      <nav className="primary-color-background">
          <div className="nav-wrapper container">
          <a href="/dashboard" className="brand-logo center">ConnectedPeer</a>
          <a href="#" data-target="slide-out" className="sidenav-trigger show-on-large"><i className="fas fa-bars"></i></a>
          <ul className="sidenav" id="slide-out">
            <Sidebar
              dashboard_data={this.props.dashboard_data}
            />      
          </ul>
          </div>
      </nav>
    );
  }
};

export default Navbar;
