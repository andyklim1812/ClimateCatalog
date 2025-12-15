import agregat from '../Assets/agregat.jpg';
import split from '../Assets/daikin_sub.jpg';
import multi from '../Assets/daikin_multi.png';
import npp from '../Assets/GFF-GFZ.jpg';
import cassete from '../Assets/main.jpg';
import geotermal from '../Assets/geotermalnue_teplovue_nasosu-1.jpg';
import canalnie from '../Assets/canalnie.webp';
import water_air from '../Assets/water_air.jpg';
import chiler from '../Assets/chiler.jpg';


export default [
    {
    id:1,
    id_category:1,
    name:'Настенные сплит-системы',
    image:split
    
},
{
    id:9,
    id_category:1,
    name:'Мульти-сплит-системы',
    image: multi
    
},
{
    id:2,
    id_category:1,
    name:'Канальные кондиционеры',
    image:canalnie
},
{
    id:3,
    id_category:1,
    name:'Кассетные кондиционеры',
    image:cassete
},
{
id:4,
id_category:1,
name:'Напольно-потолочные кондиционеры',
image:npp
},
{
    id:5,
    id_category:2,
    name:'Тепловые насосы воздух-вода',
    image: water_air
    },
    {
        id:6,
        id_category:2,
        name:'Геотермальные тепловые-насосы',
        image:geotermal
        },
        {
            id:7,
            id_category:3,
            name:'Чиллерры',
            image:chiler
            },
            {
                id:8,
                id_category:3,
                name:'Холодильные агрегаты',
                image:agregat
                },
]