import auth from 'app/auth/store/reducers';
import { combineReducers } from 'redux';
import mobileHubs from 'app/main/mobile_hubs/mobile_hubs.reducers';
import textMessages from 'app/main/messages/text_messages.reducers';
import utilsReducers from 'app/common/utils.reducers';
import fuse from './fuse';

const createReducer = asyncReducers =>
  combineReducers({
    auth,
    mobileHubs,
    textMessages,
    utilsReducers,
    fuse,
    ...asyncReducers
  });

export default createReducer;
