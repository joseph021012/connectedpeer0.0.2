import React, { Component } from 'react';

class Sidebar extends Component {
  render(){
        if(this.props.dashboard_data.logged_in){
            return (
                <div>
                    <li><div className="user-view">
                    <div className="background">
                        <img src="cloudBackground.jpg" alt="user background"/>
                    </div>
                    <a href="#user"><img className="circle" src={this.props.dashboard_data.img} alt="user"/></a>
                    <a href="#name"><span className="white-text name">{this.props.dashboard_data.name}</span></a>
                    <a href="#email"><span className="white-text email">{this.props.dashboard_data.email}</span></a>
                    <a href="#settings"><i className="fas fa-cog fa-sm"/><span className="white-text"> Settings</span></a>
                    </div></li>
                    <li><a className="waves-effect" href="/dashboard">Dashboard</a></li>
                    <li><a className="waves-effect" href="/#">Appointments</a></li>
                    <li><a className="waves-effect" href="http://localhost:3001/auth/logout">Logout</a></li>
                    <li><div className="divider"></div></li>
                    <li><a className="subheader">Contacts</a></li>
                    <li><a className="waves-effect secondary-color-background" href="#!">John Doe</a></li>
                    <li><a className="waves-effect secondary-color-background" href="#!">Jane Doe</a></li>
                    <li><a className="waves-effect tertiary-color-background" href="#!">James Doe</a></li>
                    <li><a className="waves-effect tertiary-color-background" href="#!">John Doe</a></li>
                    <li><a className="waves-effect tertiary-color-background" href="#!">Jane Doe</a></li>
                    <li><a className="waves-effect secondary-color-background" href="#!">James Doe</a></li>
                </div>
            );
        } else return (
            <div>
                <li><a className="waves-effect" href="https://connectedpeertutoring.org">About Us</a></li>
                <li><div className="divider"></div></li>
                <li><a className="waves-effect" href="http://localhost:3001/auth/google">Login/Signup</a></li>
            </div>
        );
    };
};

export default Sidebar;
