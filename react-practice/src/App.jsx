import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import ClassBasedComponent from './class-based-component'
import FunctionalComponent from './function-component'
import JsxExample from './jsx-example'
import ExportImportExample from './export-import-example'
import Header from './nested-component'
import ClassBasedStateExample from './state-in-react/state-in-classBasedComponet'
import FunctionBasedStateExample from './state-in-react/state-in-functionalComponent'
import PropsExample from './props'
import LiftingStateUpExample from './lifting-state-up-example'
import Container from './children-props'
import Greeting from './defaulProps'
import StyledComponent from './styled-component'
import ConditionallyRenderedComponent from './conditionallyRenderComponent'
import NumberList from './renderListOfData'
import HandleButtonExample from './handle-button'
import HandleInput from './handle-input'
import LifeCycleMethod from './lifeCycleMethod'
import UseStateExample from './useState'
import UseEffectExample from './useEffect'
import DataFetchingExample from './dataFetchingExample'
import LoadingStateExample from './loadingStateExample'
import PropDrillingExample from './propDrilling'
import CompA from './propDrilling'
import MyProvider from './contextAPI'
import ConsumeContextExample from './useContext'
import UpdateContextExample, { MyUpdateProvider } from './updateContext'
import MultipleContextExample, { MyProviderForMultipleContext } from './multipleContext'
import UseReducerExample from './useReducer'
import UseReducerWithComplexStateObj from './useReducerWithComplexStateObject'
import UseReducerWithAdditionalArgumentExample from './useReducerWithAdditionalArgument'
import UseRefExample from './useRefHook'
import UseRefStoreMutableValues from './useRefStoreMutableValues'
import ManageFormExample from './manageForm'
import UseFetchCustomHookExample from './customHooks/components/useFetchExample'
import WindowResizeCustomHookExample from './customHooks/components/useWindowResizeCustomHookExample'
import Home from './routing/components/home'
import Login from './routing/components/login'
// import handleButtonExample from './handle-button'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navigation from './routing/components/navigation'
import Users from './pages/users'
import UserDetails from './pages/UserDetails'
import Dashboard from './pages/Dashboard'
import Profile from './pages/Profile'
import Settings from './pages/Settings'
import UseCallbackExample from './useCallback'
import UseMemoExample from './useMemo'
import ReactMemoExample from './reactMemo'
import ReconciliationExample from './reconciliation'
import ControlledComponentExample from './controlledComponent'
import UncontrolledComponentExample from './uncontrolledComponent'
import RenderPropsExample from './renderProps'
function App() {
  const [count, setCount] = useState(0);

  const handleIncrement = () => {
    setCount(count + 1);
  }

  return (
    <>
      {/* <h1><ClassBasedComponent/></h1> */}
      {/* <FunctionalComponent/> */}
      {/* <JsxExample/> */}
      {/* <ExportImportExample/> */}
      {/* <Header/> */}
      {/* <ClassBasedStateExample/> */}
      {/* <FunctionBasedStateExample/> */}
      {/* <PropsExample name='John'/> */}
      {/* <PropsExample name='Doe'/> */}
      {/* <LiftingStateUpExample count={count} onIncrement={handleIncrement}/> */}
      {/* <Container>
      <p>props.children example</p>
    </Container> */}
      {/* <Greeting/> */}
      {/* <Greeting name='Rahul'/> */}
      {/* <StyledComponent/> */}
      {/* <ConditionallyRenderedComponent isLoggedIn={true} flag={false}/> */}
      {/* <NumberList numbers={[1,2,3,4,5]}/> */}
      {/* <HandleButtonExample/> */}
      {/* <HandleInput/> */}
      {/* <LifeCycleMethod/> */}
      {/* <UseStateExample/> */}
      {/* <UseEffectExample/> */}
      {/* <DataFetchingExample/> */}
      {/* <LoadingStateExample/> */}
      {/* <CompA/> */}
      {/* <MyProvider>
      <div>Child Component</div>
    </MyProvider> */}
      {/* <MyProvider>
      <ConsumeContextExample/>
    </MyProvider> */}

      {/* <MyUpdateProvider>
      <UpdateContextExample/>
    </MyUpdateProvider> */}

      {/* <MyProviderForMultipleContext>
      <MultipleContextExample/>
    </MyProviderForMultipleContext> */}
      {/* <UseReducerExample/> */}
      {/* <UseReducerWithComplexStateObj/> */}
      {/* <UseReducerWithAdditionalArgumentExample/> */}
      {/* <UseRefExample/> */}
      {/* <UseRefStoreMutableValues/> */}
      {/* <ManageFormExample/> */}
      {/* <UseFetchCustomHookExample/> */}
      {/* <WindowResizeCustomHookExample/> */}
      {/* <BrowserRouter> */}
      {/* <Navigation />
      <Routes>
        <Route path='/home' element={<Home />} />
        <Route path='/login' element={<Login />} />
        <Route path="/users" element={<Users />} />
        <Route path="/users/:id" element={<UserDetails />} />
      </Routes> */}

      {/* <Routes>
        <Route path="/dashboard" element={<Dashboard />}>
          <Route path="profile" element={<Profile />} />
          <Route path="settings" element={<Settings />} />
        </Route>
      </Routes> */}
      {/* </BrowserRouter> */}
      {/* <UseCallbackExample/> */}
      {/* <UseMemoExample/> */}
      {/* <ReactMemoExample/> */}
      {/* <ReconciliationExample/> */}
      {/* <ControlledComponentExample/> */}
      {/* <UncontrolledComponentExample/> */}
      <RenderPropsExample/>

    </>
  )
}

export default App
