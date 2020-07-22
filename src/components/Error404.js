import React, { Component } from 'react';

class Error404 extends Component {
  render(){
    return (
      <div>
        <nav className="primary-color-background">
          <div className="nav-wrapper container">
            <a href="/" className="brand-logo center">ConnectedPeer</a>
          </div>
        </nav>
        <div class="row section">
          <div class="col s12 m6 offset-m3 l4 offset-l4 z-depth-6">
            <div class="card">
              <div class="card-image">
              <a href="https://connectedpeertutoring.org"><img src="../../images/Connected.svg" alt="ConnectedPeer Logo"/></a>
              </div>
              <div class="card-content center-align">
                <p>Error 404: You've arrived at a page that does not exist :(</p>
                <a className="waves-effect waves-light btn back tertiary-color-background" href="/">Click here to go back to a page that exists</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  } 
};

export default Error404;
