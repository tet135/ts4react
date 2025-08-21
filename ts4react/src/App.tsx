import React, { JSX } from 'react';
import './App.css';

// const test: JSX.Element = <div>Test</div> //JSX.Element - default!

type AppProps = {
  testProps?: JSX.Element;
  children?: React.ReactNode//React.ReactNode - для повноцінного компоненту, для виводу будь-якого типу даних, в т.ч. примітивів

}

const App: React.FC<AppProps> = ({testProps, children}) => { //React.FC для компонента, з типізацією <AppProps>
  //писати const, замість function!
  return (
    <div className="App">
      <header className="App-header">
       <p>{testProps}</p>
       {children}
      </header>
    </div>
  );
}

export default App;
