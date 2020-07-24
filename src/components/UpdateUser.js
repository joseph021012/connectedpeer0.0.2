import React, {Component} from 'react';
import Snackbar from '@material-ui/core/Snackbar';
import MuiAlert from '@material-ui/lab/Alert';

import api from '../api';

class UpdateUser extends Component {
    constructor(props) {
        super(props);

        this.onChangeDisplayName = this.onChangeDisplayName.bind(this);
        this.onChangeFirstName = this.onChangeFirstName.bind(this);
        this.onChangeLastName = this.onChangeLastName.bind(this);
        this.onChangeGrade = this.onChangeGrade.bind(this);
        this.handleClose = this.handleClose.bind(this);
        
        this.onSubmit = this.onSubmit.bind(this);

        this.state = {
            displayName: null,
            firstName: null,
            lastName: null,
            image: null,
            hours: null,
            grade: 0,
            contacts: [null],
            openSuccess: false,
            openErr: false
        }
    }

    onChangeDisplayName(e) {
        this.setState({
            displayName: e.target.value,
            openSuccess: false,
            openErr: false
        });
    }

    onChangeFirstName(e) {
        this.setState({
            firstName: e.target.value,
            openSuccess: false,
            openErr: false
        });
    }

    onChangeLastName(e) {
        this.setState({
            lastName: e.target.value,
            openSuccess: false,
            openErr: false
        });
    }

    onChangeGrade(e) {
        this.setState({
            grade: e.target.value,
            openSuccess: false,
            openErr: false
        });
    }

    onSubmit(e) {
        e.preventDefault();

        const updatedUser = {
            displayName: this.state.displayName,
            grade: this.state.grade,
            firstName: this.state.firstName,
            lastName: this.state.lastName,
            image: this.props.user_data.image,
            hours: this.props.user_data.hours,
            contacts: this.props.user_data.contacts
        }

        if(this.state.grade === 0 && this.props.user_data.grade === 0){
            this.setState({
                openErr: true
            });
        } else if (this.props.user_data.grade === 0) {
            api.postUserUpdate(updatedUser);
            this.setState({
                openSuccess: true
            });
            window.location.href = "/";
        } else {
            api.postUserUpdate(updatedUser);
            this.setState({
                openSuccess: true
            });
        }
    }

    handleClose(event, reason) {
        if (reason === 'clickaway') return;
        this.setState({
            openSuccess: false,
            openErr: false
        });
    };

    render() {
        return (
            <div className="row">
                <div className="col s12 m6 offset-m3 l6 offset-l3 z-depth-6">
                    <div className="row">
                        <form className="col s12" onSubmit={this.onSubmit} id="User_Update_Form">
                            <div className="row">
                                <div className="input-field col s6">
                                    <input id="name" type="text" className="validate" onChange={this.onChangeDisplayName}/>
                                    <label for="name">Display Name</label>
                                </div>
                                <div class="input-field col s6">
                                    <select id="grade" onChange={this.onChangeGrade} value={this.state.grade}>
                                        <option value="0" disabled selected>Select your grade</option>
                                        <option value="7">7</option>
                                        <option value="8">8</option>
                                        <option value="9">9</option>
                                        <option value="10">10</option>
                                        <option value="11">11</option>
                                        <option value="12">12</option>
                                        <option value="13">College and above</option>
                                    </select>
                                    <label>Grade</label>
                                </div>
                            </div>
                            <div className="row">
                                <div className="input-field col s6">
                                    <input id="first_name" type="text" className="validate" onChange={this.onChangeFirstName}/>
                                    <label for="first_name">First Name</label>
                                </div>
                                <div className="input-field col s6">
                                    <input id="last_name" type="text" className="validate" onChange={this.onChangeLastName}/>
                                    <label for="last_name">Last Name</label>
                                </div>
                            </div>
                            <div className="row">
                                <div className="input-field col s12">
                                    <input placeholder="" disabled value={this.props.user_data.email} id="email" type="email" className="validate"/>
                                    <label for="email">Email</label>
                                </div>
                            </div>
                            <input type="submit" value="Update User Info" className="waves-effect waves-light btn tertiary-color-background"/>
                        </form>
                    </div>
                </div>
                <Snackbar open={this.state.openErr} autoHideDuration={6000} onClose={this.handleClose}>
                    <MuiAlert elevation={6} variant="filled" onClose={this.handleClose} severity="error">
                        Please input your grade
                    </MuiAlert>
                </Snackbar>
                <Snackbar open={this.state.openSuccess} autoHideDuration={6000} onClose={this.handleClose}>
                    <MuiAlert elevation={6} variant="filled" onClose={this.handleClose} severity="success">
                        Your user info has been successfully changed
                    </MuiAlert>
                </Snackbar>
            </div>
        )
    }
};

export default UpdateUser;

