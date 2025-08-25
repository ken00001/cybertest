import React, { useState, useEffect } from 'react';
import { Row, Col, Card, Table, Button, Modal } from 'react-bootstrap';
import { Dropdown, DropdownButton, Form, FormControl } from 'react-bootstrap';
// import {  FaRegTrashAlt } from 'react-icons/fa';
import { FaEye, FaRegTrashAlt, FaEdit, FaPlus } from 'react-icons/fa';
import TablePagination from '@mui/material/TablePagination';
import './main.css';
import avatar1 from 'assets/images/user/avatar-1.jpg';
import { Breadcrumb } from 'react-bootstrap';
import Swal from 'sweetalert2';
import { APP_PREFIX_PATH } from "../../config/constant";
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import Authentication from './Authentication';

const ManageDegree = () => {
  const navigate = useNavigate();

   const token = localStorage.getItem('token1');
    // console.log("Tioke is =", token);
    useEffect(() => {
      const checkToken = () => {
        const token = localStorage.getItem('token1');
        if (!token) {
          navigate('/login'); 
        }
      };
  
      checkToken();
    }, [navigate]); 

  const users = [
    { id: 1, email: 'MBA', name: 'Henri', price: '$5000', qty:'3',desc:'Lorem ipsum dolor sit amet', createDate: '14-05-2024 05:30:55',last:'wick' },
    { id: 2, email: 'B.Tech', name: 'John', price: '$5000',qty:'3' , desc:'Lorem ipsum dolor sit amet',createDate: '14-05-2024 05:30:55' ,last:'james' },
    { id: 3, email: 'M.Tech', name: 'Maria', price: '$5000', qty:'3' ,desc:'Lorem ipsum dolor sit amet', createDate: '14-05-2024 05:30:55',last:'Gosling' },
    { id: 4, email: 'BCA', name: 'Ross', price: '$5000', qty:'3' ,desc:'Lorem ipsum dolor sit amet', createDate: '14-05-2024 05:30:55' ,last:'Sina' },
    { id: 5, email: 'B.Com', name: 'Alex', price: '$5000', qty:'3' ,desc:'Lorem ipsum dolor sit amet', createDate: '14-05-2024 05:30:55',last:'Fin' },
    { id: 6, email: 'jane@gmail.com', name: 'Jane', price: '$5000',qty:'3' , desc:'Lorem ipsum dolor sit amet', createDate: '14-05-2024 05:30:55' },
    { id: 7, email: 'mark@gmail.com', name: 'Mark', price: '$5000', qty:'3' ,desc:'Lorem ipsum dolor sit amet', createDate: '14-05-2024 05:30:55' },
    { id: 8, email: 'lucy@gmail.com', name: 'Lucy', price: '$5000', qty:'3' ,desc:'Lorem ipsum dolor sit amet', createDate: '14-05-2024 05:30:55' },
    { id: 9, email: 'sam@gmail.com', name: 'Sam', price: '$5000', qty:'3' , desc:'Lorem ipsum dolor sit amet', createDate: '14-05-2024 05:30:55' },
    { id: 10, email: 'lisa@gmail.com', name: 'Lisa', price: '$5000', qty:'3' , desc:'Lorem ipsum dolor sit amet', createDate: '14-05-2024 05:30:55' },
    { id: 11, email: 'anna@gmail.com', name: 'Anna', price: '$5000',qty:'3' , desc:'Lorem ipsum dolor sit amet', createDate: '14-05-2024 05:30:55' },
    { id: 12, email: 'mike@gmail.com', name: 'Mike', price: '$5000', qty:'3' , desc:'Lorem ipsum dolor sit amet',createDate: '14-05-2024 05:30:55' },
    { id: 13, email: 'peter@gmail.com', name: 'Peter', price: '$5000',qty:'3' , desc:'Lorem ipsum dolor sit amet', createDate: '14-05-2024 05:30:55' },
    { id: 14, email: 'emily@gmail.com', name: 'Emily', price: '$5000', qty:'3' , desc:'Lorem ipsum dolor sit amet',createDate: '14-05-2024 05:30:55' },
    { id: 15, email: 'sara@gmail.com', name: 'Sara', price: '$5000', qty:'3' ,desc:'Lorem ipsum dolor sit amet', createDate: '14-05-2024 05:30:55' },
    { id: 16, email: 'steve@gmail.com', name: 'Steve', price: '$5000', qty:'3' ,desc:'Lorem ipsum dolor sit amet',  createDate: '14-05-2024 05:30:55' },
   ];

  const [page, setPage] = useState(0);
  const rowsPerPage = 50;
  const [searchTerm, setSearchTerm] = useState('');
  const [show, setShow] = useState(false);
  const [show2, setShow2] = useState(false);
  const [selectedBanner, setSelectedBanner] = useState(null);
 
  const [editdegree, setEditdegree] = useState('');
  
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
  const handleShow = () => {setShow(true); setDegreeError('');}

  const handleClose2 = () => setShow2(false);
  const handleShow2 = () => {setShow2(true); setEdit('');}

  const handleDashboard = () =>  {
    // alert("dfds")
    navigate('/dashboard'); 
  }

  // const handleAddSchool = () =>{
  //   navigate(APP_PREFIX_PATH + '/addschool'); 
  // }



  
  const [userDetails, setUserDetails] = useState([]);
  const [filteredUserDetails, setFilteredUserDetails] = useState([]);
  const [degreeToDelete, setDegreeToDelete] = useState(null);
  const [userToActivateDeactivate, setUserToActivateDeactivate] = useState(null);
 
  const [editdegreeid, setEditDegreeid] = useState(null);
  const [editdegreeName, setEditdegreeName] = useState('');
  const [newdegreename, setNewdegreename] = useState('');
  

  // const [bannerToDelete, setUserToDelete] = useState(null);
  const fetchManageDegreeDetails = async () => {
    console.log("Hello Working");
    
    try {
      const response = await axios.get('https://meribhiapp.com/2024/ranking_eyerl/server/admin/showdegreelist/');
      
      const userDetail = response.data.data;

      console.log('Response data:', userDetail);

      setUserDetails(userDetail);
      setFilteredUserDetails(userDetail); // Initialize the filtered list
    } catch (error) {
      console.error('Error fetching manage user details:', error);
      if (error.response) {
        console.log('Server Response Error:', error.response.data);
      } else if (error.request) {
        console.log('Request was made but no response received:', error.request);
      } else {
        console.log('Other Error:', error.message);
      }
    }
  };

  useEffect(() => {
    fetchManageDegreeDetails();
  }, []);
 
  const [degreename, setDegreename] = useState('')
  const [degreeError, setDegreeError] = useState('');
  const handleInputDegree = (e) => {
       setDegreename(e.target.value);
  }

  const handleAddnewDegree = async () => {
    if (!degreename.trim()) {
      setDegreeError('Please enter Degree name.');
      fetchManageDegreeDetails();
      return; // Return early to prevent further code execution
    } else {
      setDegreeError('');
    }
    try {
      const res = await axios.post(
        "https://meribhiapp.com/2024/ranking_eyerl/server/admin/addnewdegree/",
        { degree_name: degreename } // Wrap in an object
      );
  
      if (res.data.success) {

       Swal.fire({
                   icon: 'success',
                   title: 'Added!',
                   text: 'Degree added successfully.',
               });
        fetchManageDegreeDetails();        
        setDegreeError('');
        handleClose();
      } else {
        // alert("Failed to add degree: " + res.data.msg);
        Swal.fire({
          icon: 'warning',
          title: 'Duplicate Entry',
          text: 'Degree already exists.',
      });
      }
    } catch (error) {
      console.error("Error adding degree:", error);
      Swal.fire({
        icon: 'warning',
        title: 'Error Occurred',
        text: 'Something Went Wrong',
    });
    }
    fetchManageDegreeDetails();        
        setDegreeError('');
  };

  const [edit, setEdit] = useState('');

  const handleEditdegree = async() => {

    if (!editdegreeName.trim()) {
      setEdit('Please enter Degree name.');
      fetchManageDegreeDetails();
      return; // Return early to prevent further code execution
    } else {
      setEdit('');
      fetchManageDegreeDetails();
    }
    
    const degree_id = editdegreeid;

    const degree_name =  editdegreeName;

    try {
      const response = await axios.post('https://meribhiapp.com/2024/ranking_eyerl/server/admin/editdegreename/', {
        degree_id,
        degree_name,
      });
  
      if (response.data.success) {
        Swal.fire({
          icon: 'success',
          title: 'Success!',
          text: 'The Degree name has been edited successfully.',
        });
        // Optionally, clear the form or refresh the school list
        fetchManageDegreeDetails();
        handleClose2();
      } else {
        Swal.fire({
          icon: 'error',
          title: 'Error',
          text: response.data.msg || 'An error occurred while editing the school name.',
        });
      }
    } catch (error) {
      console.error('Error editing Degree name:', error);
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: 'An error occurred while editing the school name.',
      });
    }

    
  }

  const handleActionDelete = (degree_id) => {
    Swal.fire({
        icon: 'warning',
        title: 'Are you sure?',
        text: 'Do you want to delete this Degree ?',
        showCancelButton: true,
        confirmButtonText: 'Ok',
        cancelButtonText: 'Cancel'
    }).then((result) => {
        if (result.isConfirmed) {
            // If user clicked "Ok", execute the delete action
            DeleteDegree(degree_id);
            fetchManageDegreeDetails();
        } else {
            // If user clicked "Cancel", do nothing
            console.log("Delete operation was canceled.");
        }
    });
};

const DeleteDegree = async (degree_id) => {
    // console.log("Id Abhi : ", degree_id);
  
    try {
        const response = await axios.post("https://meribhiapp.com/2024/ranking_eyerl/server/admin/delete_degree", { degree_id });

        // Handle success response here
        if (response.data.success) {
            Swal.fire({
                icon: 'success',
                title: 'Deleted!',
                text: 'The degree has been deleted successfully.',
            });
            fetchManageDegreeDetails();
        } else {
            Swal.fire({
                icon: 'error',
                title: 'Oops...',
                text: 'Something went wrong! Please try again.',
            });
        }
    } catch (error) {
        console.error("Error deleting degree:", error);
        Swal.fire({
            icon: 'error',
            title: 'Oops...',
            text: 'An error occurred while deleting the degree.',
        });
    }
};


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
      // Check if username and email exist and are strings before calling toLowerCase
      const degree_name = (user.degree_name || '').toLowerCase();
      // const email = (user.email || '').toLowerCase();
      const createtime = user.createtime ? formatDate(user.createtime).toLowerCase() : '';

      // Return whether any of the conditions match the lowercased filter
      return (
        degree_name.includes(lowercasedFilter) ||
        // email.includes(lowercasedFilter) ||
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
      <Breadcrumb>
      <Authentication/>
        <Breadcrumb.Item to="#">
          <i className="feather icon-home" />
        </Breadcrumb.Item>
        <Breadcrumb.Item to="#" onClick={handleDashboard}>Dashboard</Breadcrumb.Item>
        <Breadcrumb.Item to="#">Manage Degree</Breadcrumb.Item>
      </Breadcrumb>
      <Row>
        <Col sm={12}>
          <Card>
            <Card.Header>
            <Form className="p-2">
            <Row className="justify-content-between">
                  <Col md={10}>
                    <FormControl
                      type="text"
                      placeholder="Search"
                      className="mr-sm-2"
                      value={searchTerm}
                      onChange={handleSearch}
                      style={{ maxWidth: '220px', width: '100%' }}
                    />
                  </Col>
                  <Col md={2}>
                    <Button onClick={handleShow}>
                      <FaPlus style={{ marginRight: '5px' }} />
                      Add Degree
                    
                    </Button>
                  </Col>
                </Row>
              </Form>
            </Card.Header>
            <Card.Body className="p-0">
              <div className="table-card" style={{ height: 100 * filteredUserDetails.length }}>
                <Table responsive hover>
                  <thead>
                    <tr>
                      <th style={{ textAlign: 'center' }}>S.No</th>
                      <th style={{ textAlign: 'center' }}>Action</th>   
                      {/* <th style={{ textAlign: 'center' }}>Email</th>
                      <th style={{ textAlign: 'center' }}>Status</th>
                      <th style={{ textAlign: 'center' }}> Quantity</th> */}
                      <th style={{ textAlign: 'center' }}> Degree </th>
                      <th style={{ textAlign: 'center' }}>Create Date & Time</th>
                    </tr>
                  </thead>
                  <tbody>
                    {(rowsPerPage > 0 ? filteredUserDetails.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage) : filteredUserDetails).map((user, index) => (
                      <tr key={user.degree_id}>
                        <td style={{ textAlign: 'center' }}>{page * rowsPerPage + index + 1}</td>
                        <td style={{ textAlign: 'center' }}>
                          <DropdownButton title="Action" id={`dropdown-${user.degree_id}`} onSelect={(eventKey, event) => handleSelect(eventKey, event, user)} className="btn-action">
                            <Dropdown.Item eventKey="edit" onClick={() => {
                              handleShow2();
                              setEditDegreeid(user.degree_id);  
                              setEditdegreeName(user.degree_name)

                            }}>
                               <FaEdit className="icon" style={{ marginRight: '8px' }} /> Edit
                            </Dropdown.Item>
                            
                            <Dropdown.Item eventKey="delete" onClick={() => {
                              // Directly pass the degree_id here
                              setDegreeToDelete(user.degree_id); // Optionally set the state if you need to use it elsewhere
                              handleActionDelete(user.degree_id); // Pass the degree_id directly
                            }}>
                              <FaRegTrashAlt className="icon" style={{ marginRight: '8px' }} /> Delete
                            </Dropdown.Item>

                          </DropdownButton>
                        </td>
                        {/* <td style={{ textAlign: 'center' }}>
                        //  {user.name}
                        </td> */}
                        {/* <td style={{ textAlign: 'center' }}>
                         {user.price}
                        </td> */}
                        {/* <td style={{ textAlign: 'center' }}>{user.qty}</td> */}
                        <td style={{ textAlign: 'center' }}>{user.degree_name}</td>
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
          <Modal.Title style={{ fontSize: '17px' }}>Add Degree</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            {/* <div className="mb-3">
              <img src={avatar1} alt="Logo" style={{ width: '70px', height: '70px', borderRadius: '50%', objectFit: 'cover' }}></img>
            </div> */}
            <div className="mb-3">
              <label htmlFor="categoryDescription" className="form-label">
                Degree Name
              </label>
              <Form.Control type="input" placeholder='Degree Name' onChange={handleInputDegree}/>
            </div>
            {degreeError && <p style={{ color: 'red', fontSize: '14px', marginTop: '-10px' }}>{degreeError}</p>}

          </Form>
        </Modal.Body>
        <Modal.Footer>
          {/* <Button variant="secondary" onClick={handleClose}>
            Close
          </Button> */}
          <Button variant="primary"
                              onClick={() => {
                                        handleAddnewDegree();
                                      
                                      }}
>
            Save 
          </Button>
        </Modal.Footer>
      </Modal>

      {/* edit banner modal */}
      <Modal show={show2} onHide={handleClose2}>
        <Modal.Header closeButton>
          <Modal.Title style={{ fontSize: '17px' }}>Edit Degree Name</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            {selectedBanner && (
              <>
                {/* <div className="mb-3">
                  <img src={avatar1} alt="Logo" style={{ width: '70px', height: '70px', borderRadius: '50%', objectFit: 'cover' }}></img>
                </div> */}
                <div className="mb-3">
                  {/* <label htmlFor="categoryDescription" className="form-label">
                    Banner Image
                  </label> */}
                  <Form.Control 
                        type="input" 
                        value={editdegreeName} 
                        onChange={(e)=>{setEditdegreeName(e.target.value);}} 
                        placeholder="Enter degree name"/>

                </div>
                {edit && <p style={{ color: 'red', fontSize: '14px', marginTop: '-10px' }}>{edit}</p>}

              </>
            )}
          </Form>
        </Modal.Body>
        <Modal.Footer>
          {/* <Button variant="secondary" onClick={handleClose2}>
            Close
          </Button> */}
          <Button variant="primary" onClick={ () => {  handleEditdegree();    }           }>
            Update
          </Button>
        </Modal.Footer>
      </Modal>
      {/* edit banner modal */}
    </div>
  );
};

export default ManageDegree;
