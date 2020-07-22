import React, { Component } from 'react';
import { Redirect } from "react-router-dom";
import api from '../api';

class Login extends Component {
  constructor() {
    super();

    this.state = {
      waiting: true,
      logged_in: true,
    };
  }

  async componentDidMount() {
    await api.getLoggedIn().then(json => this.setState({logged_in: json}));
    this.setState({waiting: false});
  }

  render(){
    if (this.state.waiting) return null;
    else {
      if (this.state.logged_in) return <Redirect to={{pathname: "/Home"}}/>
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
  }
};

export default Login;
