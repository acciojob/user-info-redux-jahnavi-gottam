import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { updateName, updateEmail } from './redux/actions';

function App() {
  const dispatch = useDispatch();
  const name = useSelector((state) => state.name);
  const email = useSelector((state) => state.email);

  return (
    <div className="App">
      <h1>User Information</h1>

      <div>
        <label>
          Name:
          <input
            type="text"
            value={name}
            onChange={(e) => dispatch(updateName(e.target.value))}
            placeholder="Enter your name"
          />
        </label>
      </div>

      <div>
        <label>
          Email:
          <input
            type="email"
            value={email}
            onChange={(e) => dispatch(updateEmail(e.target.value))}
            placeholder="Enter your email"
          />
        </label>
      </div>

      <div className="output">
        <p>Name - {name}</p>
        <p>Email - {email}</p>
      </div>
    </div>
  );
}

export default App;
