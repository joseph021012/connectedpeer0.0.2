import React, { Component } from 'react';
import { withRouter } from 'react-router-dom';
import api from '../api';

import Avatar from '@material-ui/core/Avatar';

class UserInfo extends Component {
    constructor(props) {
        super(props);

        this.state = {
            userId: null,
            user_data: {}
        }
    }

    componentDidMount() {
        const userId = this.props.match.params.userId;
        this.setState({
            userId: userId,
        });
        api.getUserWithId(userId).then(json => this.setState({user_data: json}));
    }
    render(){
        console.log(this.state)
        if (this.state.user_data.user_dne) window.location.href = "/";
        return (
            <div>
                <div className="row">
                    <div className="col s12 m6 offset-m3 l6 offset-l3 z-depth-6">
                    <Avatar alt={this.state.user_data.displayName+"'s pfp"} src={this.state.user_data.image}/>
                    </div>
                </div>
            </div>
        )
    }
};

const UserInfoWithRouter = withRouter(UserInfo);
export default UserInfoWithRouter;