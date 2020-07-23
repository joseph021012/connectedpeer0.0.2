import React, { Component } from 'react';

class Dashboard extends Component {
    render(){
        if (this.props.user_data.grade === 0) {
            var goal = 10 ** Math.ceil(Math.log10(this.props.user_data.hours+1))
            return (
                <div>
                    <div className="row">
                        <div className="col s12 m6 offset-m3 l6 offset-l3 z-depth-6">
                            <h4 className="primary-color">Welcome {this.props.user_data.displayName}</h4>
                            <div>You have volunteered for: {this.props.user_data.hours} hours</div>
                            <div>Current Goal: {goal} hours</div>
                            <div className="progress">    
                                <div className="determinate" style={{width: this.props.user_data.hours/goal*100 + "%"}}></div>
                            </div>
                        </div>
                    </div>
                    <div className="center">
                        <a href="/home/update" class="waves-effect waves-light btn-large secondary-color-background">Finish Setting Up Your Account</a>
                    </div>
                </div>
            )
        }
        if(this.props.user_data.logged_in){
            var goal = 10 ** Math.ceil(Math.log10(this.props.user_data.hours+1))
            return (
                <div className="row">
                    <div className="col s12 m6 offset-m3 l6 offset-l3 z-depth-6">
                        <h4 className="primary-color">Welcome {this.props.user_data.displayName}</h4>
                        <div>You have volunteered for: {this.props.user_data.hours} hours</div>
                        <div>Current Goal: {goal} hours</div>
                        <div className="progress">    
                            <div className="determinate" style={{width: this.props.user_data.hours/goal*100 + "%"}}></div>
                        </div>
                    </div>
                </div>
            );
        } else return null;
    }
};

export default Dashboard;

