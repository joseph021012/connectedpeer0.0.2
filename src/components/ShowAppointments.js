import React, { Component } from 'react';
import ShowAppointment from './ShowAppointment';

class ShowAppointments extends Component {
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
        if(this.props.user_data.appointments.length > 0) return(
            <div>
                <h4 className="primary-color">Future Appointments:</h4>
                {this.props.user_data.appointments.map((v,i,ar) => {
                    return <ShowAppointment user_data={this.props.user_data} appointment={v} updateState={this.props.updateState}/>
                })}
            </div>
        )
        else return <h4 className="primary-color">You have no future appointments</h4>
    }
};

export default ShowAppointments;

