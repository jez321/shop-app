import React from 'react';
import { App } from './App';
import Adapter from 'enzyme-adapter-react-16';
import { shallow, configure } from 'enzyme';
configure({ adapter: new Adapter() });

// firebase 13's node build needs a global fetch, which jsdom does not provide,
// so stub the firebase wrapper instead of loading the real SDK in unit tests.
jest.mock('./firebase/firebase.utils', () => ({
  auth: { onAuthStateChanged: jest.fn(() => jest.fn()), signOut: jest.fn() },
  firestore: {},
  createUserProfileDocument: jest.fn(),
  signInWithGoogle: jest.fn()
}));

const setup = (props = { setCurrentUser: () => {} }, state = null) => {
  const wrapper = shallow(<App {...props} />);
  if (state) wrapper.setState(state);
  return wrapper;
};

test('renders without error', () => {
  const wrapper = setup();
  expect(wrapper).toBeTruthy();
});
