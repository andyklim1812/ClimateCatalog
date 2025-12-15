import * as React from 'react';
import { Paper, Typography } from '@mui/material';
import {  HOST_STRAPI, SUBCATALOG_ROUTE,  } from '../utils';
import { useNavigate } from 'react-router-dom';
import { CATEGORIES } from '../ApolloQuery/Categories';
import { make_category } from '..';
import { styled } from '@mui/material/styles';
import { Box} from '@mui/material';
import useMediaQuery from '@mui/material/useMediaQuery';
import DragHandleIcon from '@mui/icons-material/DragHandle';
import data from '../A-Data/data_category';
import cont from './hover.module.css'



 const Item = styled(Paper)(({ theme }) => ({
 
      backgroundColor: theme.palette.mode === 'dark' ? '#1A2027' : '#F0FFF0',
      ...theme.typography.body2,
      padding: theme.spacing(2),
      color: theme.palette.text.secondary,
      // width: '33%',
      cursor:'pointer',
      textAlign:'center',
      
     

    }));

 function CardCategory() {
  const matches = useMediaQuery('(min-width:1200px)');
  // const category = useReactiveVar(make_category);
  
 const navigate = useNavigate();
  
  function Nav() {
    navigate(SUBCATALOG_ROUTE)
  };


  return (
    
    <>
   

{data.map(list =><>{matches ? <Item key={list.id}  className ={cont.d} style={{width: '33%'}}
onClick={() =>{Nav();make_category(list.id)}}>

    <Typography variant='h7'  >{list.description}</Typography>
      
      <img alt={list.name} style={{width:'300px',height:'300px'}}
    src={list.image}/>
     
    <Typography variant='h4' className ={cont.d}>{list.name}</Typography>  
    <Typography variant='capture' style={{color:'#7FFF00'}} >Открыть каталог</Typography>
  
     </Item> : 

    <Item key={list.id}  className ={cont.d} onClick={() =>{Nav();make_category(list.id)}}>

    <Typography variant='h7'  >{list.description}</Typography>
      
    <Typography variant='h4' className ={cont.d}>{list.name}</Typography>  
    <Typography variant='capture' style={{color:'#7FFF00'}} >Открыть каталог</Typography>
  
     </Item>
    }</>)}
   
</>
  
  );
}
export default CardCategory ;