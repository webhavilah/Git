import React from 'react'
import Props from './components/Props'
import PropsTwo from './components/PropsTwo'
import Style from './components/Style'
import State from './components/State'
import StateTwo from './components/StateTwo'
import UseEfffect from './components/UseEfffect'
import Map from './components/Map'
import { Event } from './components/Event'
import EventTwo from './components/EventTwo'
import { Condition } from './components/Condition'
import { Image } from './components/Image'
import FetchMethod from './components/FetchMethod'
import Axios from './components/Axios'
import LoadingState from './components/LoadingState'
import Tanstack from './components/Tanstack'
import Assignment from './components/Assignment'
import ExtraLesson from './components/ExtraLesson'
import AssignmentTwo from './components/AssignmentTwo'
import ClassWork from './components/ClassWork'
import TanstackTwo from './components/TanstackTwo'
import BirthDay from './components/BirthDay'
import BirthdayTwo from './components/BirthdayTwo'
import AssignmentThree from './components/AssignmentThree'
import Movie from './components/Movie'
import MovieTwo from './components/MovieTwo'
import Form from './components/Form'
import FormAssignment from './components/FormAssignment'
import FormAssignmentTwo from './components/FormAssignmentTwo'
import Home from './pages/Home'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Contact from './pages/Contact'
import Navbar from './components/ui/Navbar'
import About from './pages/About'
import Career from './pages/Career'
import NewBranchFile from './components/ui/NewBranchFile'

const App = () => {
  return (
    <Router>
      {/* <Navbar/> */}
      <Routes>
        {/* <Route index element={<Home/>}/> */}
        <Route path='/about' element={<About/>}/>
        <Route path='/contact' element={<Contact/>}/>
        <Route path='/career' element={<Career/>}/>

      </Routes>


    <div>
      {/* <Props name="Havilah" age="13"/> */}
      {/* <Props email="havilahadekanye@2012" number="08120399691"/> */}

    {/* <PropsTwo name="Havilah" number="08120399691" age="13"/> */}

    {/* < Style/> */}

    {/* <State/> */}

    {/* <StateTwo/> */}

    {/* <UseEfffect/> */}

    {/* <Map/> */}

    {/* <Event/> */}

    {/* <EventTwo/> */}

    {/* <Condition/> */}

    {/* <Image/> */}
    {/* <FetchMethod/> */}

    {/* <Axios/> */}

    {/* <LoadingState/> */}
    
    {/* <Tanstack/> */}

    {/* <TanstackTwo/>     */}

    {/* <Assignment/> */}

    {/* <AssignmentTwo/> */}

    {/* <ExtraLesson/> */}

    {/* <ClassWork/> */}

  {/* <BirthDay/> */}

    {/* <BirthdayTwo/> */}
    
    {/* <AssignmentThree/> */}

    {/* <Movie/> */}

    {/* <MovieTwo/> */}

    {/* <Form/> */}

    {/* <FormAssignment/> */}

    {/* <FormAssignmentTwo/> */}

    <NewBranchFile/>
     </div>
    </Router>
  )
}

export default App