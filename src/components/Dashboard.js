import React, { Component } from 'react';

class Dashboard extends Component {
    render(){
        if (!this.props.user_data._id){
            return(
                <div className="center">
                    <div className="preloader-wrapper big active">
                        <div className="spinner-layer spinner-blue-only">
                        <div className="circle-clipper left">
                            <div className="circle"></div>
                        </div><div className="gap-patch">
                            <div className="circle"></div>
                        </div><div className="circle-clipper right">
                            <div className="circle"></div>
                        </div>
                        </div>
                    </div>
                </div>
            )
        }
        if (this.props.user_data.grade === 0) window.location.href = "/user/update";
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
    }
};

export default Dashboard;

