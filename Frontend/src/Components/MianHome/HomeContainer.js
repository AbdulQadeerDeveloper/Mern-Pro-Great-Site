import { connect } from 'react-redux';
import Home from './Home';
import { fetchData } from './actions';

const mapStateToProps = (state) => {
    return {
        Title: state.Title,
        Discription: state.Discription
    };
};

const mapDispatchToProps = (dispatch) => {
    return {
        fetchData: (data) => {
            dispatch(fetchData(data));
        }
    };
};

const HomeContainer = connect(mapStateToProps, mapDispatchToProps)(Home);

export default HomeContainer;
