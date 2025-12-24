import {configureStore} from '@reduxjs/toolkit'
import counterReducer from './counterSlice'
import formReducer from './formSlice'
import emailReducer from './emailSlice'

export default configureStore({
    reducer:{
        counter:counterReducer,
        form:formReducer,
        email:emailReducer

        
    }
})