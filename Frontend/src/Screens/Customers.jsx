import React, { useState, useEffect, useCallback } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
  AppBar,
  Toolbar,
  Container,
  Box,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  TablePagination,
  Typography,
  TextField,
  InputAdornment,
  CssBaseline,
  GlobalStyles,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemText,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  MenuItem,
  ListItemIcon,
  Menu,
  Snackbar,
  Alert,
  Skeleton
} from "@mui/material";

import TableSortLabel from "@mui/material/TableSortLabel";

import MenuIcon from "@mui/icons-material/Menu";
import EditIcon from "@mui/icons-material/Edit";
import NotificationsActiveIcon from "@mui/icons-material/NotificationsActive";
import PersonIcon from "@mui/icons-material/Person";
import ExitToAppIcon from "@mui/icons-material/ExitToApp";
import LanguageIcon from "@mui/icons-material/Language";

import {
  Dashboard as DashboardIcon,
  Notifications as NotificationsIcon,
  People as PeopleIcon,
  BarChart as BarChartIcon,
  Settings as SettingsIcon,
} from "@mui/icons-material";

import { FaSearch } from "react-icons/fa";

import { Helmet } from "react-helmet-async";

import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";

import { format, parseISO } from "date-fns";

import { apiRequest } from "../APIs/apiHelpers";
import { ENDPOINTS } from "../APIs/apiConstants";

import image1 from "../assets/image.png";

const Customers = () => {

const navigate = useNavigate();

const [menu, setMenu] = useState("Customers");
const menuItems = ["Dashboard", "Reminders", "Customers"];

const [page, setPage] = useState(0);
const rowsPerPage = 10;

const [drawerOpen, setDrawerOpen] = useState(false);
const [searchTerm, setSearchTerm] = useState("");

const [order, setOrder] = useState("asc");
const [orderBy, setOrderBy] = useState("created_at");

const [loading, setLoading] = useState(true);

const [data, setData] = useState({ table1: [] });

const [openModal, setOpenModal] = useState(false);
const [editData, setEditData] = useState(null);

const [anchorEl, setAnchorEl] = useState(null);
const open = Boolean(anchorEl);

const [alertOpen, setAlertOpen] = useState(false);
const [alertMessage, setAlertMessage] = useState("");
const [alertSeverity, setAlertSeverity] = useState("info");

const tableHeaders = [
"No",
"Name",
"WhatsApp Number",
"Gender",
"Marital Status",
"Anniversary Date",
"Descriptions",
"CreatedAt",
"Actions"
];

const showAlert = (message, severity="error")=>{
setAlertMessage(message);
setAlertSeverity(severity);
setAlertOpen(true);
};

const handleAlertClose = ()=>setAlertOpen(false);

const fetchCustomers = async () => {
try {

setLoading(true);

const result = await apiRequest(ENDPOINTS.CUSTOMERS,"GET");

setData({table1: result});

} catch (error) {

showAlert("Failed to fetch customers");

} finally {

setLoading(false);

}
};

useEffect(()=>{
fetchCustomers();
},[]);

const handleSearch = useCallback(async ()=>{

try{

setLoading(true);

const endpoint = `/customers${
searchTerm ? `?search=${encodeURIComponent(searchTerm)}` : ""
}`;

const result = await apiRequest(endpoint,"GET");

setData({table1: result});

}catch(error){

showAlert("Search failed");

}finally{

setLoading(false);

}

},[searchTerm]);

useEffect(()=>{

const delay=setTimeout(()=>{
handleSearch();
},500);

return ()=>clearTimeout(delay);

},[handleSearch]);

// Sorting
const handleRequestSort = (property)=>{
const isAsc = orderBy === property && order === "asc";
setOrder(isAsc ? "desc" : "asc");
setOrderBy(property);
};

// Filter
const filteredCustomers = data.table1.filter((item)=>
`${item.first_name} ${item.last_name}`
.toLowerCase()
.includes(searchTerm.toLowerCase())
);

// Sort
const sortedCustomers = [...filteredCustomers].sort((a,b)=>{

if(orderBy==="created_at"){

const dateA = new Date(a.created_at);
const dateB = new Date(b.created_at);

return order==="asc" ? dateA-dateB : dateB-dateA;

}

return 0;

});

const currentData = sortedCustomers.slice(
page*rowsPerPage,
page*rowsPerPage+rowsPerPage
);

const handleChangePage=(event,newPage)=>{
setPage(newPage);
};

const handleAddCustomer=()=>{
setEditData({
first_name:"",
middle_name:"",
last_name:"",
whatsApp_number:"",
gender:"",
marital_status:"",
anniversary_date:null,
descriptions:""
});
setOpenModal(true);
};

const handleEdit = (row) => {

setEditData({
customer_id: row.customer_id,
first_name: row.first_name || "",
middle_name: row.middle_name || "",
last_name: row.last_name || "",
whatsApp_number: row.whatsApp_number || "",
gender: row.gender || "",
marital_status: row.marital_status || "",
anniversary_date: row.anniversary_date
? parseISO(row.anniversary_date)
: null,
descriptions: row.descriptions || ""
});

setOpenModal(true);

};

const handleSave = async () => {

try{

if(!editData.first_name || !editData.whatsApp_number){

showAlert("Please fill required fields","warning");
return;

}

const payload = {
...editData,
anniversary_date: editData.anniversary_date
? format(editData.anniversary_date,"yyyy-MM-dd")
: null
};

let url = ENDPOINTS.CUSTOMERS;
let method = "POST";

if(editData.customer_id){

url = `${ENDPOINTS.CUSTOMERS}/${editData.customer_id}`;
method = "PUT";

}

await apiRequest(url,method,payload);

setOpenModal(false);

fetchCustomers();

showAlert("Customer saved successfully","success");

}catch(error){

showAlert("Failed to save customer");

}

};

const handleLogout = ()=>{
localStorage.removeItem("access_token");
navigate("/signin");
};

const handleClick = (event) => setAnchorEl(event.currentTarget);
const handleClose = () => setAnchorEl(null);

return(

<LocalizationProvider dateAdapter={AdapterDateFns}>

<Helmet>
<title>Customers - Reminder App</title>
</Helmet>

<CssBaseline/>

<GlobalStyles styles={{"*":{margin:0,padding:0,boxSizing:"border-box"}}}/>

{/* APPBAR */}

<AppBar position="fixed" sx={{bgcolor:"#fff"}} color="default">

<Toolbar sx={{display:"flex",boxShadow:5}}>

<Typography component={Link} to="/" style={{textDecoration:"none",color:"inherit"}} variant="h4" sx={{fontWeight:"bold"}}>
Reminder App
</Typography>

<Box sx={{display:{xs:"none",md:"flex"},alignItems:"center",ml:"auto",gap:4}}>

{menuItems.map((item)=>(
<Link
key={item}
to={item==="Dashboard"?"/":`/${item.toLowerCase()}`}
style={{
textDecoration:"none",
color:menu===item?"#9C664A":"#333",
fontSize:"18px",
fontWeight:menu===item?"bold":"normal"
}}
onClick={()=>setMenu(item)}
>
{item}
</Link>
))}

<IconButton onClick={handleClick}>
<SettingsIcon/>
</IconButton>

<Menu anchorEl={anchorEl} open={open} onClose={handleClose}>

<MenuItem>
<PersonIcon sx={{mr:1}}/> Profile
</MenuItem>

<MenuItem>
<NotificationsActiveIcon sx={{mr:1}}/> Notification
</MenuItem>

<MenuItem onClick={handleLogout}>
<ExitToAppIcon sx={{mr:1}}/> Logout
</MenuItem>

</Menu>

<Link to="/signup">
<img src={image1} alt="profile" height={40} style={{borderRadius:"50%"}}/>
</Link>

</Box>

<IconButton sx={{display:{xs:"flex",md:"none"},ml:"auto"}} onClick={()=>setDrawerOpen(true)}>
<MenuIcon/>
</IconButton>

</Toolbar>

</AppBar>

{/* Drawer */}

<Drawer anchor="right" open={drawerOpen} onClose={()=>setDrawerOpen(false)}>

<Box sx={{width:250,p:2}}>

<List>

<ListItem button component={Link} to="/">
<ListItemIcon><DashboardIcon/></ListItemIcon>
<ListItemText primary="Dashboard"/>
</ListItem>

<ListItem button component={Link} to="/reminders">
<ListItemIcon><NotificationsIcon/></ListItemIcon>
<ListItemText primary="Reminders"/>
</ListItem>

<ListItem button component={Link} to="/customers">
<ListItemIcon><PeopleIcon/></ListItemIcon>
<ListItemText primary="Customers"/>
</ListItem>

<ListItem button component={Link} to="/reports">
<ListItemIcon><BarChartIcon/></ListItemIcon>
<ListItemText primary="Reports"/>
</ListItem>

</List>

</Box>

</Drawer>

<Toolbar/>

<Container>

<Typography variant="h4" sx={{mt:3}}>Customers</Typography>

<Typography sx={{color:"#9C664A"}}>
Manage your customers and their details
</Typography>

<Box display="flex" justifyContent="space-between" flexWrap="wrap" gap={2} mt={2}>

<TextField
placeholder="Search by name..."
value={searchTerm}
onChange={(e)=>setSearchTerm(e.target.value)}
sx={{width:"350px"}}
InputProps={{
startAdornment:(
<InputAdornment position="start">
<FaSearch/>
</InputAdornment>
)
}}
/>

<Button
variant="contained"
sx={{backgroundColor:"#F58C54",color:"#000",borderRadius:"15px"}}
onClick={handleAddCustomer}
>
+ Add Customer
</Button>

</Box>

<TableContainer component={Paper} sx={{mt:2}}>

<Table size="small">

<TableHead>

<TableRow>

{tableHeaders.map((header)=>(
<TableCell key={header} sx={{fontWeight:"bold",bgcolor:"#F5EBE8"}}>

{header==="CreatedAt" ? (

<TableSortLabel
active={orderBy==="created_at"}
direction={order}
onClick={()=>handleRequestSort("created_at")}
>
{header}
</TableSortLabel>

):(header)}

</TableCell>
))}

</TableRow>

</TableHead>

<TableBody>

{loading ? (

[...Array(rowsPerPage)].map((_,i)=>(
<TableRow key={i}>
{tableHeaders.map((_,j)=>(
<TableCell key={j}><Skeleton/></TableCell>
))}
</TableRow>
))

):(currentData.map((row,index)=>(

<TableRow key={row.customer_id || index} hover>

<TableCell>{page*rowsPerPage+index+1}</TableCell>
<TableCell>{row.first_name} {row.last_name}</TableCell>
<TableCell>{row.whatsApp_number}</TableCell>
<TableCell>{row.gender}</TableCell>
<TableCell>{row.marital_status}</TableCell>
<TableCell>{row.anniversary_date}</TableCell>
<TableCell>{row.descriptions}</TableCell>
<TableCell>{row.created_at}</TableCell>

<TableCell>

<IconButton onClick={()=>handleEdit(row)}>
<EditIcon/>
</IconButton>

</TableCell>

</TableRow>

)))}

</TableBody>

</Table>

</TableContainer>

<TablePagination
component="div"
page={page}
onPageChange={handleChangePage}
rowsPerPage={rowsPerPage}
rowsPerPageOptions={[]}
count={sortedCustomers.length}
/>

</Container>

{/* MODAL */}

<Dialog open={openModal} onClose={()=>setOpenModal(false)} fullWidth>

<DialogTitle>
{editData?.customer_id ? "Edit Customer":"Add Customer"}
</DialogTitle>

<DialogContent>

<TextField
label="First Name"
fullWidth
margin="dense"
value={editData?.first_name || ""}
onChange={(e)=>setEditData({...editData,first_name:e.target.value})}
/>

<TextField
label="Middle Name"
fullWidth
margin="dense"
value={editData?.middle_name || ""}
onChange={(e)=>setEditData({...editData,middle_name:e.target.value})}
/>

<TextField
label="Last Name"
fullWidth
margin="dense"
value={editData?.last_name || ""}
onChange={(e)=>setEditData({...editData,last_name:e.target.value})}
/>

<TextField
label="WhatsApp Number"
fullWidth
margin="dense"
value={editData?.whatsApp_number || ""}
onChange={(e)=>setEditData({...editData,whatsApp_number:e.target.value})}
/>

<TextField
select
label="Gender"
fullWidth
margin="dense"
value={editData?.gender || ""}
onChange={(e)=>setEditData({...editData,gender:e.target.value})}
>
<MenuItem value="male">Male</MenuItem>
<MenuItem value="female">Female</MenuItem>
<MenuItem value="other">Other</MenuItem>
</TextField>

<TextField
select
label="Marital Status"
fullWidth
margin="dense"
value={editData?.marital_status || ""}
onChange={(e)=>setEditData({...editData,marital_status:e.target.value})}
>
<MenuItem value="single">Single</MenuItem>
<MenuItem value="married">Married</MenuItem>
</TextField>

<DatePicker
label="Anniversary Date"
value={editData?.anniversary_date || null}
onChange={(newVal)=>setEditData({...editData,anniversary_date:newVal})}
renderInput={(params)=>(<TextField {...params} fullWidth margin="dense"/>)}
/>

<TextField
label="Description"
fullWidth
margin="dense"
value={editData?.descriptions || ""}
onChange={(e)=>setEditData({...editData,descriptions:e.target.value})}
/>

</DialogContent>

<DialogActions>

<Button onClick={()=>setOpenModal(false)}>Cancel</Button>

<Button variant="contained" onClick={handleSave}>
Save
</Button>

</DialogActions>

</Dialog>

<Snackbar
open={alertOpen}
autoHideDuration={4000}
onClose={handleAlertClose}
anchorOrigin={{vertical:"top",horizontal:"center"}}
>
<Alert severity={alertSeverity}>{alertMessage}</Alert>
</Snackbar>

</LocalizationProvider>

);
};

export default Customers;