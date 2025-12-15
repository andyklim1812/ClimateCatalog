import * as React from 'react';
import { useQuery } from '@apollo/client';
import { PROMOTIONS } from '../ApolloQuery/Promotions';
import { HOST_STRAPI } from '../utils';
import Carousel from 'react-material-ui-carousel'
import { Paper, CardMedia } from '@mui/material'
import Box from '@mui/material/Box';
import Home from '../Assets/HOME 1kW.jpg';
import MiniOffice from '../Assets/MINI OFFICE 500W.jpg';

const Landing = [Home, MiniOffice];

export default function CardLanding() {

  function Time() {
    return true
  }

  const Loading = setTimeout(Time,5000);
  console.log(Loading);


  return (
    <>
   
  <Box>
      <Paper> 
      
      <Carousel 
      
       >
            {
                Landing.map( (item, i) =>    <Paper sx={{ marginLeft:'auto', marginRight:'auto'}} key={item}>
               
                <CardMedia
            component="img"
          
            image={item}
           
          />
            </Paper> )
            }
        </Carousel>
      

      </Paper> 
    </Box>
    </>
  );
}

