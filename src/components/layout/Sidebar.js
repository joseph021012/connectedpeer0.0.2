import React, { Component } from 'react';
import M from 'materialize-css';

class Sidebar extends Component {
    componentDidMount(){
        M.AutoInit();
    }

    render(){
        if(this.props.user_data.logged_in){
            return (
                <div>
                    <li><div className="user-view">
                    <div className="background">
                        <img src="/cloudBackground.jpg" alt="user background"/>
                    </div>
                    <a href={"/user/"+this.props.user_data._id}><img className="circle" src={this.props.user_data.image} alt="user"/></a>
                    <a href={"/user/"+this.props.user_data._id}><span className="white-text name">{this.props.user_data.displayName}</span></a>
                    <a href={"/user/"+this.props.user_data._id}><span className="white-text email">{this.props.user_data.email}</span></a>
                    <a href="/update"><i className="fas fa-cog fa-sm"/><span className="white-text"> User Settings</span></a>
                    </div></li>
                    <li><a className="waves-effect" href="/">Dashboard</a></li>
                    <li><a className="waves-effect" href="/appointments">Appointments</a></li>
                    <li><a className="waves-effect" href="/tutor">Volunteer as Tutor</a></li>
                    <li><a className="waves-effect" href="http://localhost:3001/auth/logout">Logout</a></li>
                    <li><div className="divider"></div></li>
                    <li><a className="subheader" href="#!">Contacts</a></li>
                    <li><a className="waves-effect secondary-color-background" href="/12">John Doe</a></li>
                    <li><a className="waves-effect secondary-color-background" href="/13">Jane Doe</a></li>
                    <li><a className="waves-effect tertiary-color-background" href="/41">James Doe</a></li>
                    <li><a className="waves-effect tertiary-color-background" href="/21">John Doe</a></li>
                    <li><a className="waves-effect tertiary-color-background" href="/31">Jane Doe</a></li>
                    <li><a className="waves-effect secondary-color-background" href="/14">James Doe</a></li>
                    <li><div className="divider"></div></li>
                    <li><a className="subheader" href="https://connectedpeertutoring.org/">© 2020 CPT</a></li>
                    <li><a className="waves-effect" href="https://connectedpeertutoring.org/about">About Us</a></li>
                    <li><a className="waves-effect" href="https://connectedpeertutoring.org/privacy-policy">Privacy Policy</a></li>
                    <li><div className="divider"></div></li>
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
