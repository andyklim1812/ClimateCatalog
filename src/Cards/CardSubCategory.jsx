
import * as React from 'react';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import { CardActionArea } from '@mui/material';
import {  Box } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import Stack from '@mui/material/Stack';
import CircularProgress from '@mui/material/CircularProgress';
import data from '../A-Data/data_subcategory';
import { useReactiveVar } from '@apollo/client';
import { make_category } from '..';
import { make_subcategory } from '..';
import { SHOP_ROUTE } from '../utils';

export default function CardSubcategories() {
  const navigate = useNavigate();
  const category = useReactiveVar(make_category);
  let data_filter = data.filter(el => el.id_category == category ? el : '')
  
  function Nav() {
    navigate(SHOP_ROUTE)
  }

  return (
   <>
       <Box sx={{display:'flex',flexWrap:'wrap',justifyContent:'space-evenly'}} >
    {data_filter.map(list => 
   
          <Card sx={{
           minWidth: 345,maxWidth: 355,minHeight:400,maxHeight:450, margin:1 }} 
          onClick={() => {Nav();make_subcategory(list.id)}} 
     key={list.id}>
        <CardContent  style={{color:'#7FFF00', textAlign:'center'}}>
          <Typography variant="capture">
          Открыть каталог
          </Typography>
          </CardContent>
      <CardActionArea>
        <CardMedia
          component="img"
          height="200"
          image={list.image}
          alt={list.name}
        />
        <CardContent sx={{marginTop:'2rem'}}>
          <Typography gutterBottom variant="h5" align='center' component="div">
            {list.name}
          </Typography>
        </CardContent>
      </CardActionArea>
    </Card>
    
  )}
     </Box>
    
    </>
  );
}