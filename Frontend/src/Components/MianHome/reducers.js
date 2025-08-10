// reducers.js
const initialState = {
    Title: '',
    Discription: ''
};

const reducer = (state = initialState, action) => {
    switch (action.type) {
        case 'FETCH_DATA':
            return {
                ...state,
                Title: action.payload.Title,
                Discription: action.payload.Discription
            };
        default:
            return state;
    }
};

export default reducer;