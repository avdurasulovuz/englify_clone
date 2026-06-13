import React from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import FeedbackStudent from './components/FeedbackStudent'
import StudentResult from './components/StudentResult'
import Result from './components/Result'
import OurCourses from './components/OurCourses'
import Conveniences from './components/Conveniences'
import Opportunities from './components/Opportunities'
import Teacher from './components/Teacher'
import ApplicationEnglify from './components/ApplicationEnglify'
import TypesAndPrice from './components/TypesAndPrice'
import Registration from './components/Registration'
import Footer from './components/Footer'

function App() {
  return (
    <>
      <Header />
      <Hero />
      <FeedbackStudent />
      <StudentResult />
      <Result />

      <OurCourses />
      <Conveniences />
      <Opportunities />
      <Teacher />
      <ApplicationEnglify />
      <TypesAndPrice />
      <Registration />
      <Footer />
    </>
  )
}

export default App