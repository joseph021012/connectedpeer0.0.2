import React, {Component} from 'react';
import Snackbar from '@material-ui/core/Snackbar';
import MuiAlert from '@material-ui/lab/Alert';

import api from '../../api';

class UpdateUser extends Component {
    constructor(props) {
        super(props);

        this.onChangeDisplayName = this.onChangeDisplayName.bind(this);
        this.onChangeFirstName = this.onChangeFirstName.bind(this);
        this.onChangeLastName = this.onChangeLastName.bind(this);
        this.handleClose = this.handleClose.bind(this);
        
        this.onSubmit = this.onSubmit.bind(this);

        this.state = {
            displayName: null,
            firstName: null,
            lastName: null,
            image: null,
            hours: null,
            contacts: [null],
            open: false
        }
        console.log(this.state)
    }

    onChangeDisplayName(e) {
        this.setState({
            displayName: e.target.value
        });
    }

    onChangeFirstName(e) {
        this.setState({
            firstName: e.target.value
        });
    }

    onChangeLastName(e) {
        this.setState({
            lastName: e.target.value
        });
    }

    onSubmit(e) {
        e.preventDefault();

        console.log(this.props.user_data)

        const updatedUser = {
            displayName: this.state.displayName || this.props.user_data.displayName,
            firstName: this.state.firstName || this.props.user_data.firstName,
            lastName: this.state.lastName || this.props.user_data.lastName,
            image: this.props.user_data.image,
            hours: this.props.user_data.hours,
            contacts: this.props.user_data.contacts
        }

        api.postUserUpdate(updatedUser);
        this.setState({
            open: true
        });
    }

    handleClose(event, reason) {
        if (reason === 'clickaway') return;
        this.setState({
            open: false
        });
    };

    render() {
        return (
            <div className="row">
                <div className="col s12 m6 offset-m3 l6 offset-l3 z-depth-6">
                    <div className="row">
                        <form className="col s12" onSubmit={this.onSubmit} id="UserUpdateForm">
                            <div className="row">
                                <div className="input-field col s12">
                                <input id="name" type="text" className="validate" onChange={this.onChangeDisplayName}/>
                                <label for="name">Display Name</label>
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
                <Snackbar open={this.state.open} autoHideDuration={6000} onClose={this.handleClose}>
                    <MuiAlert elevation={6} variant="filled" onClose={this.handleClose} severity="success">
                        Your user information has been successfully changed
                    </MuiAlert>
                </Snackbar>
            </div>
        )
    }
};

export default UpdateUser;

