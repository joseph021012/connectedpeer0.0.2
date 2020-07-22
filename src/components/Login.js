import React, { Component } from 'react';

class Login extends Component {
  render(){
    return (
      <div>
        <nav className="primary-color-background">
          <div className="nav-wrapper container">
            <a href="/" className="brand-logo center">ConnectedPeer</a>
          </div>
        </nav>
        <div className="row section">
          <div className="col s12 m6 offset-m3 l4 offset-l4 z-depth-6">
            <div className="card">
              <div className="card-image">
              <a href="https://connectedpeertutoring.org"><img src="../../images/Connected.svg" alt="ConnectedPeer Logo"/></a>
              </div>
              <div className="card-content center-align">
                <a href="http://localhost:3001/auth/google">
                  <img src={'../../images/GoogleLogin.png'}
                  onMouseOver={e => (e.currentTarget.src = "../../images/GoogleLoginHover.png")}
                  onMouseOut={e => (e.currentTarget.src = "../../images/GoogleLogin.png")}
                  alt="Google Login"
                  />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  } 
};

export default Login;
