import React, { Component } from 'react';

class Login extends Component {
  render(){
    if(!this.props.dashboard_data.logged_in){
      return (
        <div className="container login-container">
          <div className="card">
            <div className="card-content">
              <div className="section">
              <a href="https://connectedpeertutoring.org"><img src="../../images/Connected.svg" alt="ConnectedPeer Logo"/></a>
              </div>
              <div className="divider"/>
              <div className="section">
                <a href="http://localhost:3001/auth/google">
                  <img src={'../../images/GoogleLogin.png'}
                  onMouseOver={e => (e.currentTarget.src = "../../images/GoogleLoginHover.png")}
                  onMouseOut={e => (e.currentTarget.src = "../../images/GoogleLogin.png")}
                  />
                </a>
              </div>
            </div>
          </div>
        </div>
      );
    } else return null;
  }
};

export default Login;
