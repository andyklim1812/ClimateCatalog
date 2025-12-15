import React from 'react';
import Carousel from 'react-material-ui-carousel'
import { Paper, CardMedia } from '@mui/material'

export default function CarouselUi(data){
 

    return (
        <Carousel navButtonsAlwaysVisible >
              <Paper sx={{maxWidth: 500 ,marginLeft:'auto', marginRight:'auto'}} key={data.data.id}>
               
                <CardMedia
                
            component="img"
            width="12"
            height="500"
            image={data.data.image}
            
          />
            </Paper> 
            
        </Carousel>
    )
}

