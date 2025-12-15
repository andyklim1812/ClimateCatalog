import  React,{useState} from 'react';
import PropTypes from 'prop-types';
import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import Skeleton from '@mui/material/Skeleton';
import CarouselUi from '../ComponentsPage/CarouselUi';
import { Box } from '@mui/material';
import { styled } from '@mui/material/styles';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell, { tableCellClasses } from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import AddShoppingCartIcon from '@mui/icons-material/AddShoppingCart';
import { Seo } from '../Seo/Seo';
import { useCart } from 'react-use-cart';
import AdbIcon from '@mui/icons-material/Adb';
import { make_oneproduct } from '..';
import { useReactiveVar } from '@apollo/client';




const StyledTableCell = styled(TableCell)(({ theme }) => ({
  [`&.${tableCellClasses.head}`]: {
    backgroundColor: theme.palette.common.black,
    color: theme.palette.common.white,
  },
  [`&.${tableCellClasses.body}`]: {
    fontSize: 14,
  },
}));
const StyledTableRow = styled(TableRow)(({ theme }) => ({
  '&:nth-of-type(odd)': {
    backgroundColor: theme.palette.action.hover,
  },
  // hide last border
  '&:last-child td, &:last-child th': {
    border: 0,
  },
}));
function createData(name, size, quantity) {
  return {name, size, quantity  };
}


function Media(props) {
  
  const [size,setSize] = useState(false);
  const {addItem} = useCart();
  const product = useReactiveVar(make_oneproduct);
  console.log(product)

const rows = [
  createData('Тип компрессора',product.options.typeCompr,'--'),
  createData('Холодова потужність',product.options.coolPower,'kWt'),
  createData('Теплова потужність', product.options.heatPower,'kWt'),
  // createData('Мощность Btu', product.options.heatPower,'Btu/h'),
  createData('Тип фреону', product.options.freon
    ,'--'),
  // createData('Уровень шума',product.noise,'db'),
  createData('Кількість Фаз',product.options.powerF,'--'),
  // createData('Минимальная t* улицы', product.workUp,'--'),
  createData('Розмір зовн.блоку', product.options.sizeout
    ,'mm'),
  createData('Розмір внутр.блоку', product.options.sizein
    ,'mm'),
];

const handleClick = () =>{
   
  setSize(true);
};
const handleUpClick = () =>{
setSize(false);
};
function cardClick(data){
  addItem({id:data.id,
    name:data.name,
    brand:data.brand,
    image:data.image,
    model: data.model,
    price: data.price});
}



  const { loading = false } = props;
  

  return (
    <>
           <Seo
           
        title={product.model}
        description={product.description}
        type="webapp"
        name={product.brand}
      />
    <Card sx={{ maxWidth: "xl", m: 2, minHeight:"100vh" }} key={product.id}>
      <CardHeader
        avatar={
          loading ? (
            <Skeleton animation="wave" variant="circular" width={40} height={40} />
          ) : (
            <AdbIcon sx={{ display: { xs: 'none', md: 'flex' }, mr: 1 }} />
          )
        }
        action={
          loading ? null : (
            <IconButton aria-label="settings" onMouseDown={handleClick}  
            // onMouseUp={
            //   handleUpClick} 
            onClick={()=>cardClick(product)}
              >
              <AddShoppingCartIcon color={size ? 'secondary' : 'warning'} fontSize={size ? 'large' : 'medium' }/>
              {/* <MoreVertIcon /> */}
            </IconButton>
          )
        }
        title={
          loading ? (
            <Skeleton
              animation="wave"
              height={10}
              width="80%"
              style={{ marginBottom: 6 }}
              
            />
          ) : (
           `${product.name}  ${product.brand}`
          
          )
        }
        subheader={
          loading ? (
            <Skeleton animation="wave" height={10} width="40%" />
          ) : (
            `Модель ${product.model}`
            
          )
        }
       
      />
      {loading ? (
        <Skeleton sx={{ height: 190 }} animation="wave" variant="rectangular" />
      ) : (
        <CarouselUi data ={product} />
   
      )}

      <CardContent>
        {loading ? (
          <React.Fragment>
            <Skeleton animation="wave" height={10} style={{ marginBottom: 6 }} />
            <Skeleton animation="wave" height={10} width="80%" />
          </React.Fragment>
        ) : (
          <Box >
            <Typography variant='h6' sx={{color: '#7FFF00'}}>Цена:{product.price}$</Typography>
            <Typography variant='h6'>Опис:</Typography>
            <Typography >{product.description}</Typography>
            <Typography variant='h6'>Техничні дані:</Typography>

            <TableContainer component={Paper}>
      <Table sx={{ minWidth: 700 }} aria-label="customized table">
        <TableHead>
          <TableRow>
            <StyledTableCell>Найменування</StyledTableCell>
            <StyledTableCell align="right">-</StyledTableCell>
            <StyledTableCell align="right">од.</StyledTableCell>
            
          </TableRow>
        </TableHead>
        <TableBody>
          {rows.map((row,i) => (
            <StyledTableRow key={i}>
              <StyledTableCell component="th" scope="row">
                {row.name}
              </StyledTableCell>
              <StyledTableCell align="right">{row.size}</StyledTableCell>
              <StyledTableCell align="right">{row.quantity}</StyledTableCell>
              
            </StyledTableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
   
    
          </Box>
        )}
      </CardContent>
    </Card>
    </>
  );
}

Media.propTypes = {
  loading: PropTypes.bool,
};

export default function Product() {
  return (
    <div>
      <Media />
     
    </div>
  );
}