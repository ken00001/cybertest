import React, { useEffect, useState } from 'react';
import { Row, Col, Card, Table, Button, Modal } from 'react-bootstrap';
import { Dropdown, DropdownButton, Form, FormControl } from 'react-bootstrap';
import { FaEye, FaRegTrashAlt ,FaPlus} from 'react-icons/fa';
import TablePagination from '@mui/material/TablePagination';
import './main.css';
import avatar1 from 'assets/images/user/avatar-1.jpg';
import { Breadcrumb } from 'react-bootstrap';
import { APP_PREFIX_PATH } from "../../config/constant";
import { useNavigate } from 'react-router-dom';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import Authentication from './Authentication';

const ViewRankedPeople = () => {
  const navigate = useNavigate();
  const { user_id } = useParams();

  console.log("User ID:", user_id);

  const [page, setPage] = useState(0);
  const rowsPerPage = 50;
  const [searchTerm, setSearchTerm] = useState('');
  const [show, setShow] = useState(false);
  const [show2, setShow2] = useState(false);
  const [selectedBanner, setSelectedBanner] = useState(null);

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleSelect = (eventKey, event, user) => {
    if (eventKey === 'edit') {
      setSelectedBanner(user);
      handleShow2();
    } else {
      // Handle other dropdown item selections if needed
      console.log(`Selected item: ${eventKey}`);
    }
  };


  
  const handleView = () => {
    navigate('/view-customer');
  };


  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  const handleClose2 = () => setShow2(false);
  const handleShow2 = () => setShow2(true);

  const handleDashboard = () =>  {
    // alert("dfds")
    navigate('/dashboard'); 
  }
  
  const handleManageUser = () =>  {
    // alert("dfds")
    navigate('/user_list'); 
  }

  const [userDetails, setUserDetails] = useState([]);
  const [filteredUserDetails, setFilteredUserDetails] = useState([]);
  const [userToDelete, setUserToDelete] = useState(null);
  const [userToActivateDeactivate, setUserToActivateDeactivate] = useState(null);
  const [viewUserId, setViewUserId] = useState(null);
  const[userEmail, setUserEmail] = useState('');

  const fetchManageUserDetails = async () => {
    try {
      const response = await axios.get(
        `https://meribhiapp.com/2024/ranking_eyerl/server/admin/viewrankedpeople/${user_id}`
      );
  
      const responseData = response.data.data;
  
      // Handle ranking data or email-only response
      if (Array.isArray(responseData)) {
        // Case: Ranking data is available
        setUserDetails(responseData);
        setFilteredUserDetails(responseData); // Initialize the filtered list
        if (responseData.length > 0 && responseData[0].email) {
          setUserEmail(responseData[0].email);
        }
      } else if (responseData.email) {
        // Case: Only email is returned
        setUserEmail(responseData.email);
      }
  
      console.log("Fetched Email:", responseData.email || (responseData[0]?.email ?? "No email found"));
    } catch (error) {
      console.error("Error fetching manage user details:", error);
  
      if (error.response) {
        console.log("Server Response Error:", error.response.data);
      } else if (error.request) {
        console.log("Request was made but no response received:", error.request);
      } else {
        console.log("Other Error:", error.message);
      }
    }
  };
  
//   fetchManageUserDetails()

  useEffect(() => {
    fetchManageUserDetails();
  }, []);

  const users = [
    { id: 1, email: 'test@gmail.com', name: 'Henri', one: '5',  two:'3', three: '5',  four:'3',status:'Active', createDate: '14-05-2024 05:30:55' , last: 'Wick',},
    { id: 2, email: 'demo@gmail.com', name: 'John', one: '1', two:'4' , three: '5',  four:'3', status:'Active',createDate: '14-05-2024 05:30:55' , last: 'Sina' },
    { id: 2, email: 'demo@gmail.com', name: 'John', one: '1', two:'4' , three: '5',  four:'3', status:'Active',createDate: '14-05-2024 05:30:55' , last: 'Jonson' },
    { id: 2, email: 'demo@gmail.com', name: 'John', one: '1', two:'4' , three: '5',  four:'3',  status:'Active',createDate: '14-05-2024 05:30:55' , last: 'Chruise'},
    { id: 3, email: 'try@gmail.com', name: 'Maria', one: '5',  two:'2' , three: '5',  four:'3', status:'Active', createDate: '14-05-2024 05:30:55', last: 'Wick' },
    { id: 4, email: 'maria@gmail.com', name: 'Ross', one: '2',  two:'1' ,status:'Active', createDate: '14-05-2024 05:30:55' },
    { id: 5, email: 'alex@gmail.com', name: 'Alex', one: '3',  two:'5' ,status:'Active', createDate: '14-05-2024 05:30:55' },
    { id: 6, email: 'jane@gmail.com', name: 'Jane', one: '$5000',qty:'3' , status:'Active', createDate: '14-05-2024 05:30:55' },
    { id: 7, email: 'mark@gmail.com', name: 'Mark', one: '$5000', qty:'3' ,status:'Active', createDate: '14-05-2024 05:30:55' },
   ];

  
  const handleSearch = (event) => {
    const term = event.target.value;
    setSearchTerm(term);
    filterResults(term);
  };


  const filterResults = (searchTerm) => {
    // Ensure searchTerm is a string and handle cases where it might be null or undefined
    const lowercasedFilter = (searchTerm || '').toLowerCase();

    // Filter userDetails with proper null checks
    const filtered = userDetails.filter((user) => {
        console.log('name', user);
        
      // Check if username and email exist and are strings before calling toLowerCase
      // const username = (user.username || '').toLowerCase();
      const first_name = (user.first_name || '').toLowerCase();
      const last_name = (user.last_name || '').toLowerCase();
      
      // const email = (user.email || '').toLowerCase();
      const createtime = user.createtime ? formatDate(user.createtime).toLowerCase() : '';


      // Return whether any of the conditions match the lowercased filter
      return (
        // username.includes(lowercasedFilter) ||
        first_name.includes(lowercasedFilter) ||
        last_name.includes(lowercasedFilter) ||
        createtime.includes(lowercasedFilter)
      );
    });

    // Update the state with the filtered results
    setFilteredUserDetails(filtered);
  };

  function formatDate(date) {
    const padTo2Digits = (num) => num.toString().padStart(2, '0');
    const formattedDate = new Date(date);
    const day = padTo2Digits(formattedDate.getDate());
    const month = padTo2Digits(formattedDate.getMonth() + 1);
    const year = formattedDate.getFullYear();
    let hours = formattedDate.getHours();
    const minutes = padTo2Digits(formattedDate.getMinutes());
    const ampm = hours >= 12 ? 'PM' : 'AM';
    hours = hours % 12;
    hours = hours ? hours : 12; // the hour '0' should be '12'
    const strHours = padTo2Digits(hours);

    return `${day}/${month}/${year} ${strHours}:${minutes} ${ampm}`;
  }


  const emptyRows = rowsPerPage - Math.min(rowsPerPage, filteredUserDetails.length - page * rowsPerPage);

  return (
    <div>
       {/* <Authentication/> */}
       <Breadcrumb>
      
              <Breadcrumb.Item to="#">
                <i className="feather icon-home" />
              </Breadcrumb.Item>
              <Breadcrumb.Item to="#" onClick={handleDashboard} >Dashboard </Breadcrumb.Item>
              <Breadcrumb.Item to="#" onClick={handleManageUser} > Manage User </Breadcrumb.Item>
              <Breadcrumb.Item to="#"> View User </Breadcrumb.Item>
            </Breadcrumb>
      <Row>
        <Col sm={12}>
          <Card>
            <Card.Header>
            <h5>
                Ranked People 
            </h5>
           
            <Form className="p-2">
                <Row className="justify-content-end">
                   <Col md={5}>
                   <h6 >
                            {/* Johnmail@gmail.com */}
                        </h6>
                        <h5> Ranked By : {userEmail ? userEmail : "NA" }</h5>
                   </Col>
                  <Col md={3}>
                    <FormControl type="text" placeholder="Search " className="mr-sm-2" value={searchTerm} onChange={handleSearch} />
                  </Col>
                </Row>
              </Form>
            </Card.Header>
            <Card.Body className="p-0">
              <div className="table-card" style={{ height: '500px' }}>
                <Table responsive hover>
                  <thead>
                    <tr>
                      <th style={{ textAlign: 'center' }}>S.No</th>
                      <th style={{ textAlign: 'center' }}>First Name</th>    
                      <th style={{ textAlign: 'center' }}>Last Name</th>    
                      <th style={{ textAlign: 'center' }}>Critical Thinking Skill</th>   
                      <th style={{ textAlign: 'center' }}>Professional Skill</th>
                      <th style={{ textAlign: 'center' }}>Team Skill</th>
                      <th style={{ textAlign: 'center' }}>Motivation Skill</th>
                      <th style={{ textAlign: 'center' }}>Leadership Skill </th>
                      <th style={{ textAlign: 'center' }}>Create Date & Time</th>
                    </tr>
                  </thead>
                  <tbody>
                    {(rowsPerPage > 0 ? filteredUserDetails.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage) : filteredUserDetails).map((user, index) => (
                      <tr key={user.ranking_user_id}>
                        <td style={{ textAlign: 'center' }}>{page * rowsPerPage + index + 1}</td>
                        {/* <td style={{ textAlign: 'center' }}>
                          <DropdownButton title="Action" id={`dropdown-${user.id}`} onSelect={(eventKey, event) => handleSelect(eventKey, event, user)} className="btn-action">
                            <Dropdown.Item eventKey="view">
                              <FaEye className="icon" style={{ marginRight: '8px' }} onClick={handleView} /> View
                            </Dropdown.Item>
                            
                            <Dropdown.Item eventKey="delete">
                              <FaRegTrashAlt className="icon" style={{ marginRight: '8px' }} /> Delete
                            </Dropdown.Item>
                          </DropdownButton>
                        </td> */}
                        {/* <td style={{ textAlign: 'center' }}>
                        //  {user.name}
                        </td> */}
                        {/* <td style={{ textAlign: 'center' }}>
                         {user.price}
                        </td> */}
                        <td style={{ textAlign: 'center' }}>{user.first_name}</td>
                        <td style={{ textAlign: 'center' }}>{user.last_name}</td>
                        
                        <td style={{ textAlign: 'center' }}>{user.critical_thinking_skill}</td>
                        <td style={{ textAlign: 'center' }}>{user.professional_skill}</td>
                        <td style={{ textAlign: 'center' }}>{user.team_skill}</td>
                        <td style={{ textAlign: 'center' }}>{user.motivation_skill}</td>
                        <td style={{ textAlign: 'center' }}>{user.leadership_skill}</td>
                        <td style={{ textAlign: 'center' }}>{ formatDate(user.createtime) }</td>
                        
                      </tr>
                    ))}
                    {/* {emptyRows > 0 && (
                      <tr style={{ height: 53 * emptyRows }}>
                        <td colSpan={7} />
                      </tr>
                    )} */}
                  </tbody>
                </Table>   
                <TablePagination
                  style={{ textAlign: 'right', marginTop: '10px' }}
                  labelRowsPerPage="Showing 1 to 50 of 50 entries:"
                  component="div"
                  count={filteredUserDetails.length}
                  rowsPerPage={rowsPerPage}
                  page={page}
                  onPageChange={handleChangePage}
                  // rowsPerPageOptions={[5, 10, 25, 100]}
                />
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
      <Row>
        <Col sm={12} style={{ textAlign: 'right', marginTop: '10px' }}></Col>
      </Row>

      <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title style={{ fontSize: '17px' }}>Add Banner</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <div className="mb-3">
              <img src={avatar1} alt="Logo" style={{ width: '70px', height: '70px', borderRadius: '50%', objectFit: 'cover' }}></img>
            </div>
            <div className="mb-3">
              <label htmlFor="categoryDescription" className="form-label">
                Banner Image
              </label>
              <Form.Control type="file" />
            </div>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Close
          </Button>
          <Button variant="primary" onClick={handleClose}>
            Save Changes
          </Button>
        </Modal.Footer>
      </Modal>

      {/* edit banner modal */}
      <Modal show={show2} onHide={handleClose2}>
        <Modal.Header closeButton>
          <Modal.Title style={{ fontSize: '17px' }}>Edit Banner</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            {selectedBanner && (
              <>
                <div className="mb-3">
                  <img src={avatar1} alt="Logo" style={{ width: '70px', height: '70px', borderRadius: '50%', objectFit: 'cover' }}></img>
                </div>
                <div className="mb-3">
                  <label htmlFor="categoryDescription" className="form-label">
                    Banner Image
                  </label>
                  <Form.Control type="file" />
                </div>
              </>
            )}
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose2}>
            Close
          </Button>
          <Button variant="primary" onClick={handleClose2}>
            Save Changes
          </Button>
        </Modal.Footer>
      </Modal>
      {/* edit banner modal */}
    </div>
  );
};

export default ViewRankedPeople;
