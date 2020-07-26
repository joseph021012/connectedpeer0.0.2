import React, { Component } from 'react';
import moment from 'moment';
import { withRouter } from 'react-router-dom';
import api from '../api';
import UpdateUser from './UpdateUser';
import MakeAppointment from './MakeAppointment';

class UserInfo extends Component {
    constructor(props) {
        super(props);

        this.handleChange = this.handleChange.bind(this);

        this.state = {
            userId: null,
            subjects: [],
            tutorAvailability: [],
            chosenDate: null,
            current_appointments: [],
            user_data: {appointments: []}
        }
    }

    handleChange() {
        api.getUser().then(json => this.setState({current_appointments: json.appointments}));
    }

    async componentDidMount() {
        const userId = this.props.match.params.userId;
        await this.setState({userId: userId})
        api.getUserWithId(userId).then(json => {
            this.setState({user_data: json, subjects: json.subjects, tutorAvailability: json.tutorAvailability, current_appointments: this.props.user_data.appointments})
        });
    }

    render(){
        if (this.state.userId === "update") return null;
        if (this.state.userId === this.props.user_data._id || this.state.userId === "update") return <UpdateUser user_data={this.props.user_data}/>;
        if (this.state.user_data.user_dne) window.location.href = "/user";
        if (!this.state.user_data._id){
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
        } else {
            return (
                <div>
                    <div className="row">
                        <div className="col s12 m6 offset-m3 l6 offset-l3">
                            <div className="card-panel grey lighten-5">
                                <div className="row">
                                    <div className="col s3 xl1">
                                        <a href={"/user/"+this.state.user_data._id}><img className="circle responsive-img" alt={this.state.user_data.displayName+"'s pfp"} src={this.state.user_data.image}/></a>
                                    </div>
                                    <div className="col s11">
                                        <h6 className="primary-color">{this.state.user_data.displayName}</h6>
                                        {()=>{if(this.state.user_data.grade > 0)return<div className="primary-color"><span className="black-text">Grade: </span>{GradeList[GradeList.findIndex((item)=>{return item.i === this.state.user_data.grade})].grade}</div>}}
                                        {this.state.subjects.map((v,i,ar) => {
                                            if (ar.length === 0) return null
                                            else if (i === 0) return <span>Subjects {this.state.user_data.firstName} can tutor: <a className="waves-effect waves-light" href={"#"+v}>{v}</a></span>
                                            else return <span className="secondary-color">, <a className="waves-effect waves-light" href={"#"+v}>{v}</a></span>
                                        })}
                                        <div>
                                            {(this.state.user_data.bio)?"About "+this.state.user_data.firstName+":":null}
                                            <div className="secondary-color">{this.state.user_data.bio}</div>
                                        </div>
                                    </div>
                                </div>
                                <div className="row">
                                    {this.state.tutorAvailability.map((v,i,ar) => {
                                        if (ar.length === 0 || this.state.subjects.length === 0) return null;
                                        var t = moment(v).local()
                                        if (this.state.user_data.appointments.flat().indexOf(v)>=0 || this.state.user_data.appointments.flat().indexOf(v-1800000)>=0 || this.state.user_data.appointments.flat().indexOf(v+1800000)>=0) return null;
                                        if (this.state.current_appointments.flat().indexOf(v)>=0 || this.state.current_appointments.flat().indexOf(v-1800000)>=0 || this.state.current_appointments.flat().indexOf(v+1800000)>=0) return null;
                                        if (i === 0) {
                                            return(
                                                <span>
                                                    <div className="divider"></div>
                                                    <h6>Tutor Availability:</h6>
                                                    <h6 className="primary-color">{t.format("dddd MMMM Do, YYYY")}</h6>
                                                    <span><a className="waves-effect waves-teal btn-flat btn-small" href={"#"+v} onClick={()=>this.setState({chosenDate: v})}>{t.format("h:mm A")}</a></span>
                                                </span>
                                            )
                                        } else {
                                            var t0 = moment(ar[i-1]).local()
                                            if (t.format("d") !== t0.format("d")) {
                                                return(
                                                    <span>
                                                        <div className="divider"></div>
                                                        <h6 className="primary-color">{t.format("dddd MMMM Do, YYYY")}</h6>
                                                        <span><a className="waves-effect waves-teal btn-flat btn-small" href={"#"+v} onClick={()=>this.setState({chosenDate: v})}>{t.format("h:mm A")}</a></span>
                                                    </span>
                                                )
                                            } else return <span><a className="waves-effect waves-teal btn-flat btn-small" href={"#"+v} onClick={()=>this.setState({chosenDate: v})}>{t.format("h:mm A")}</a></span>
                                        }
                                    })}
                                    {(this.state.tutorAvailability.length>0)?<div><div className="divider"/><div style={{margin: "1.5em"}}/><a className="waves-effect waves-light btn modal-trigger" href="#makeAppointmentModal">Make Appointment</a></div>:null}
                                    <MakeAppointment tutor_data={this.state.user_data} user_data={this.props.user_data} appointment_time={this.state.chosenDate} updateState={this.handleChange}/>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )
        }
    }
};

const GradeList = [
    {grade: "7", i: 7},
    {grade: "8", i: 8},
    {grade: "9", i: 9},
    {grade: "10", i: 10},
    {grade: "11", i: 11},
    {grade: "12", i: 12},
    {grade: "College and above", i: 13},
]

const UserInfoWithRouter = withRouter(UserInfo);
export default UserInfoWithRouter;