import React, { useState } from 'react';
import { useReactiveVar } from '@apollo/client';
import { make_subcategory } from '..';
import { make_powerfilter } from '..';
import { make_compressorfilter } from '..';
import { make_pagination } from '..';
import CardProduct from '../Cards/CardProduct';
import Box from '@mui/material/Box';
import PaginationBlock from '../ComponentsPage/PaginationBlock';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import Select from '@mui/material/Select';
import Backdrop from '@mui/material/Backdrop';
import CircularProgress from '@mui/material/CircularProgress';
import data from '../A-Data/data';
import { useNavigate } from 'react-router-dom';

function Shop() {
  const [age, setAge] = useState(30);
  const navigate = useNavigate();
  const id_subcategory = useReactiveVar(make_subcategory);
  const pagination = useReactiveVar(make_pagination);

  const handleChange = (event) => {
    setAge(event.target.value);
  };


let filterSubcategory = data.filter(el => el.id_subcategory == id_subcategory);

const paginationVisible = id_subcategory ? filterSubcategory.length > 9 : data.length >9;

let countPage = id_subcategory ? Math.ceil(filterSubcategory.length/age) : Math.ceil(data.length/age);

let dataPage = [];

 data.map((el,i) => dataPage.length < Math.ceil(data.length/age) ? 

 dataPage.push(data.slice(i*age,(i*age) + age)) :''); 
 

    return (
      <>
      <Box>        <div style={{marginLeft:'auto'}}>
          <FormControl variant="standard" sx={{ m: 1, minWidth: 200, }}>
          <InputLabel id="demo-select-small-label" sx={{fontSize: '12px' }} >Товаров на странице</InputLabel>
  <Select
  labelId="demo-select-small-label"
  id="demo-select-small"
  value={age}
  onChange={handleChange}
  >
    
    <MenuItem value={10}>10</MenuItem>
    <MenuItem value={20}>20</MenuItem>
    <MenuItem value={30}>30</MenuItem>
  </Select>
</FormControl>
</div></Box>

      <Box sx={{display:'flex',flexWrap:'wrap',justifyContent:'space-between'}}>
      
      {id_subcategory ? filterSubcategory.map(item => <CardProduct   data ={item} key={item.id}/>) :
      dataPage[pagination-1].map(item => <CardProduct   data ={item} key={item.id} />)
      }
              
      </Box>
      <Box>{paginationVisible ? <PaginationBlock countPage={countPage}/> : ''}</Box>
      </>
    );
}


export default Shop;