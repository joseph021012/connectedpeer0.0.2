import React, { Component } from 'react';
import api from '../api';
import moment from 'moment';

class ShowAppointment extends Component {
    constructor(props) {
        super(props);

        this.state = {
            user_data: {},
            tutor: null,
        }
    }

    async componentDidMount(){
        const appointment = await this.props.appointment;
        if (appointment[1] === await this.props.user_data._id){
            api.getUserWithId(appointment[2]).then(json => {
                this.setState({user_data: json, tutor: false})
            });
        } else{
            api.getUserWithId(appointment[1]).then(json => {
                this.setState({user_data: json, tutor: true})
            });
        }
    }

    render(){
        if (this.state.tutor === null){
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
        return (
            <div className="row">
                <div className="col s12 m6 offset-m3 l6 offset-l3">
                <div className={this.state.tutor?"card-panel cyan":"card-panel blue"}>
                        <div className="row">
                            <div className="col s12 m6">
                                <h5 className="white-text"><strong>Appointment with {this.state.user_data.displayName}</strong></h5>
                                <h6 className="white-text">{moment(this.props.appointment[0]).local().format("h:mm A, dddd MMMM Do, YYYY")}</h6>
                            </div>
                            <div className="col s12 m6">
                                <h5 className="white-text">
                                    Tutor: {this.state.tutor?this.props.user_data.displayName:this.state.user_data.displayName}
                                </h5>
                            </div>
                            <div>
                                <a class={this.state.tutor?"waves-effect btn white cyan-text":"waves-effect btn white blue-text"}>Chat <i class="material-icons right">send</i></a>
                                {" "}
                                <a class={this.state.tutor?"waves-effect btn white cyan-text":"waves-effect btn white blue-text"}>Join Google Meet <i class="material-icons right">cloud</i></a>
                                {" "}
                                <a class={this.state.tutor?"waves-effect btn cyan white-text":"waves-effect btn blue white-text"}>Cancel <i class="material-icons right">delete_forever</i></a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        );
    }
};

export default ShowAppointment;

