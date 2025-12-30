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

function App() {
  return (
    <>
    {/* <h1><ClassBasedComponent/></h1> */}
    {/* <FunctionalComponent/> */}
    {/* <JsxExample/> */}
    {/* <ExportImportExample/> */}
    {/* <Header/> */}
    {/* <ClassBasedStateExample/> */}
    {/* <FunctionBasedStateExample/> */}
    <PropsExample name='John'/>
    <PropsExample name='Doe'/>
    </>
  )
}

export default App
