import { Box, Container } from '@mui/material'
import React from 'react'
import { Hero } from '../components/Hero'
import { WhoWeAre } from '../components/WhoAreWe'
import { AboutHome } from '../components/AboutHome'
import { Projects } from '../components/Proj'
import { Service } from '../components/Service'
import { CusFeedBack } from '../components/CusFeedback'
import { Footer } from '../components/Footer'

export const Home = () => {
  return (
    <div>
      <Hero/>
      <Container>
          <WhoWeAre/>
      </Container>
      <AboutHome/>
      <Container>
         <Projects/>
         <Service/>
      </Container>
      <CusFeedBack/>
    </div>
  )
}