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
import axios, { all, Axios } from 'axios';
import Authentication from './Authentication';

const ManageSchool = () => {
  const navigate = useNavigate();

  const users = [
    { id: 1, email: 'Duke', name: 'Henri', price: '$5000', qty:'3',desc:'Lorem ipsum dolor sit amet', createDate: '14-05-2024 05:30:55',last:'wick' },
    { id: 2, email: 'New York University', name: 'John', price: '$5000',qty:'3' , desc:'Lorem ipsum dolor sit amet',createDate: '14-05-2024 05:30:55' ,last:'james' },
    { id: 3, email: 'Vennila Sky School', name: 'Maria', price: '$5000', qty:'3' ,desc:'Lorem ipsum dolor sit amet', createDate: '14-05-2024 05:30:55',last:'Gosling' },
    { id: 4, email: 'Green Valley School', name: 'Ross', price: '$5000', qty:'3' ,desc:'Lorem ipsum dolor sit amet', createDate: '14-05-2024 05:30:55' ,last:'Sina' },
    { id: 5, email: 'New York University', name: 'Alex', price: '$5000', qty:'3' ,desc:'Lorem ipsum dolor sit amet', createDate: '14-05-2024 05:30:55',last:'Fin' },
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
  const [filteredUserDetails, setFilteredUserDetails] = useState([]);

  const [schoolDetails, setSchoolDetails] = useState([]);
  const [filteredSchoolDetails, setFilteredSchoolDetails] = useState([]);
  const [schoolToDelete, setSchoolToDelete] = useState(null);
  const [userToActivateDeactivate, setUserToActivateDeactivate] = useState(null);
  
  const [editschoolId, setEditschoolId] = useState(null);
  const [editschoolName, setEditschoolName] = useState('');
  const [newschoolName, setNewschoolname] = useState('');
  const [schoolError, setSchoolError] = useState('');
  
  const [schoolNames, setSchoolNames] = useState('');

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

  // const emptyRows = rowsPerPage - Math.min(rowsPerPage, users.length - page * rowsPerPage);

  const handleClose = () => setShow(false);

  const handleShow = () => {setShow(true); setSchoolError('')};

  const handleClose2 = () => setShow2(false);
  const handleShow2 = () => {setShow2(true); setEditerror('');}

  const handleDashboard = () =>  {
    // alert("dfds")
    navigate('/dashboard'); 
  }

  // const handleAddSchool = () =>{
  //   navigate(APP_PREFIX_PATH + '/addschool'); 
  // }

  // const handleActionDelete = () => {
  //   // alert("hello")
  //   Swal.fire({
  //     icon: 'warning',
  //     title: 'Are you sure?',
  //     text: 'Do you want to Delete this School ?',
  //     showCancelButton: true,
  //     confirmButtonText: 'Ok',
  //     cancelButtonText: 'Cancel'
  //   })
  // }
  
 
  const fetchManageSchoolDetails = async () => {
    // console.log("Hello Working");
    
    try {
      const response = await axios.get(`https://meribhiapp.com/2024/ranking_eyerl/server/admin/showschoollist/`);
      
      const userDetail = response.data.data;

      console.log('Response data:', userDetail);

      setSchoolDetails(userDetail);

      setFilteredSchoolDetails(userDetail); // Initialize the filtered list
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
    fetchManageSchoolDetails();
  }, []);
 
    const [schoolname, setschoolname] = useState('')
    const handleInputSchool = (e) => {
         setschoolname(e.target.value);
    }


    const handleAddnewSchool = async () => {
      if (!schoolname.trim()) {
        setSchoolError('Please enter school name.');
        
        return; // Return early to prevent further code execution
      } else {
        setSchoolError('');
      }
      fetchManageSchoolDetails();
    
      try {
        const res = await axios.post(
          "https://meribhiapp.com/2024/ranking_eyerl/server/admin/addnewschool/",
          { school_name: schoolname } // Wrap in an object
        );

  
    
        if (res.data.success) {
          // alert("School added successfully!");
          Swal.fire({
            icon: 'success',
            title: 'Added!',
            text: 'School added successfully.',
        });
          setSchoolError('');
          fetchManageSchoolDetails();
          handleClose();
        } 
       } catch (error) {
        console.error("Error adding School:", error);
        alert("An unexpected error occurred while adding the School.");
      }
      fetchManageSchoolDetails();
      setSchoolError('');
    };

    const handleActionDelete = (school_id) => {
      Swal.fire({
          icon: 'warning',
          title: 'Are you sure?',
          text: 'Do you want to delete this School ?',
          showCancelButton: true,
          confirmButtonText: 'Ok',
          cancelButtonText: 'Cancel'
      }).then((result) => {
          if (result.isConfirmed) {
              // If user clicked "Ok", execute the delete action
              DeleteSchool(school_id);
              fetchManageSchoolDetails();
          } else {
              // If user clicked "Cancel", do nothing
              console.log("Delete operation was canceled.");
          }
      });
  };
  
  const DeleteSchool = async (school_id) => {
      console.log("Id School Id : ", school_id);
    
      try {
          const response = await axios.post("https://meribhiapp.com/2024/ranking_eyerl/server/admin/delete_school", { school_id });
  
          // Handle success response here
          if (response.data.success) {
              Swal.fire({
                  icon: 'success',
                  title: 'Deleted!',
                  text: 'The School has been deleted successfully.',
              });
              fetchManageSchoolDetails();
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
  
  const [editerror, setEditerror] = useState('');


  const handleNewSchoolEdit = async () => {
    // fetchManageSchoolDetails();
    if (!editschoolName.trim()) {
      setEditerror('Please enter school name.');
      return; // Return early to prevent further code execution
    } else {
      setEditerror('');
    }
    fetchManageSchoolDetails();
  
    const school_id = editschoolId;
    // const school_name = editschoolName;
    const school_name = editschoolName

    try {
      const response = await axios.post('https://meribhiapp.com/2024/ranking_eyerl/server/admin/editschoolname/', {
        school_id,
        school_name,
      });
  
      if (response.data.success) {
        Swal.fire({
          icon: 'success',
          title: 'Success!',
          text: 'The school name has been edited successfully.',
        });
        // Optionally, clear the form or refresh the school list
        handleClose2();
        fetchManageSchoolDetails();
      } else {
        Swal.fire({
          icon: 'error',
          title: 'Error',
          text: response.data.msg || 'An error occurred while editing the school name.',
        });
      }
    } catch (error) {
      console.error('Error editing school name:', error);
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: 'An error occurred while editing the school name.',
      });
    }

  }

    const handleSearch = (event) => {
      const term = event.target.value;
      setSearchTerm(term);
      filterResults(term);
    };  
  
    const filterResults = (searchTerm) => {
      // Ensure searchTerm is a string and handle cases where it might be null or undefined
      const lowercasedFilter = (searchTerm || '').toLowerCase();
  
      // Filter userDetails with proper null checks
      const filtered = schoolDetails.filter((user) => {
        // Check if username and email exist and are strings before calling toLowerCase
        // const username = (user.username || '').toLowerCase();
        const school_name = (user.school_name || '').toLowerCase();
        const create_time = user.create_time ? formatDate(user.create_time).toLowerCase() : '';
  
        // Return whether any of the conditions match the lowercased filter
        return (
          // username.includes(lowercasedFilter) ||
          school_name.includes(lowercasedFilter) ||
          create_time.includes(lowercasedFilter)
        );
      });
  
      // Update the state with the filtered results
      setFilteredSchoolDetails(filtered);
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

    const emptyRows = rowsPerPage - Math.min(rowsPerPage, filteredSchoolDetails.length - page * rowsPerPage);

  return (
    <div>
      
      <Authentication/>
      <Breadcrumb>
      
        <Breadcrumb.Item to="#">
          <i className="feather icon-home" />
        </Breadcrumb.Item>
        <Breadcrumb.Item to="#" onClick={handleDashboard}>Dashboard</Breadcrumb.Item>
        <Breadcrumb.Item to="#">Manage School</Breadcrumb.Item>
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
                      Add School
                    </Button>
                  </Col>
                </Row>
              </Form>
            </Card.Header>
            <Card.Body className="p-0">
            <div className="table-card" style={{ height: '562px' }}>
                <Table responsive hover>
                  <thead>
                    <tr>
                      <th style={{ textAlign: 'center' }}>S.No</th>
                      <th style={{ textAlign: 'center' }}>Action</th>   
                      {/* <th style={{ textAlign: 'center' }}>Email</th>
                      <th style={{ textAlign: 'center' }}>Status</th>
                      <th style={{ textAlign: 'center' }}> Quantity</th> */}
                      <th style={{ textAlign: 'center' }}> School </th>
                      <th style={{ textAlign: 'center' }}>Create Date & Time</th>
                    </tr>
                  </thead>
                  <tbody>
                    {(rowsPerPage > 0 
                    ? filteredSchoolDetails.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage) 
                    : filteredSchoolDetails 
                    ).map((user, index) => (
                      <tr key={user.id}>
                        <td style={{ textAlign: 'center' }}>{page * rowsPerPage + index + 1}</td>
                        <td style={{ textAlign: 'center' }}>
                          <DropdownButton title="Action" id={`dropdown-${user.id}`} onSelect={(eventKey, event) => handleSelect(eventKey, event, user)} className="btn-action">
                            <Dropdown.Item eventKey="edit" onClick={() => {
                                                                            setEditschoolId(user.school_id);
                                                                            setEditschoolName(user.school_name); 
                                                                            handleShow2(); 

                            }}>
                               <FaEdit className="icon" style={{ marginRight: '8px' }} /> Edit
                            </Dropdown.Item>
                            
                            <Dropdown.Item eventKey="delete" onClick={() => {
                              // Directly pass the degree_id here
                              setSchoolToDelete(user.school_id); // Optionally set the state if you need to use it elsewhere
                              handleActionDelete(user.school_id); // Pass the degree_id directly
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
                        <td style={{ textAlign: 'center' }}>{user.school_name}</td>
                        <td style={{ textAlign: 'center' }}>{formatDate(user.create_time)}</td>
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
                  count={filteredSchoolDetails.length}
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
          <Modal.Title style={{ fontSize: '17px' }}>Add School</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            {/* <div className="mb-3">
              <img src={avatar1} alt="Logo" style={{ width: '70px', height: '70px', borderRadius: '50%', objectFit: 'cover' }}></img>
            </div> */}
            <div className="mb-3">
              <label htmlFor="categoryDescription" className="form-label">
                School Name
              </label>
              <Form.Control type="input" placeholder='School Name' onChange={handleInputSchool}/>             
            </div>
            {schoolError && <p style={{ color: 'red', fontSize: '14px', marginTop: '-10px' }}>{schoolError}</p>}

          </Form>
        </Modal.Body>
        <Modal.Footer>
          {/* <Button variant="secondary" onClick={handleClose}>
            Close
          </Button> */}
          <Button variant="primary"  onClick={() => {
                                        handleAddnewSchool();
                                        // handleClose();
                                      }}   >
            Save 
          </Button>
        </Modal.Footer>
      </Modal>

      {/* edit banner modal */}
      <Modal show={show2} onHide={handleClose2}>
        <Modal.Header closeButton>
          <Modal.Title style={{ fontSize: '17px' }}>Edit School Name</Modal.Title>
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
                      value={editschoolName}
                      onChange={(e) => {setEditschoolName(e.target.value); setEditerror('')}}
                      placeholder="Enter school name"
                /></div>

                {editerror && <p style={{ color: 'red', fontSize: '14px', marginTop: '-10px' }}>{editerror}</p>}

              </>
            )}
          </Form>
        </Modal.Body>
        <Modal.Footer>
          {/* <Button variant="secondary" onClick={handleClose2}>
            Close
          </Button> */}
          <Button variant="primary" onClick={ () => {
           
            handleNewSchoolEdit();
            
          }}>
            Update
          </Button>
        </Modal.Footer>
      </Modal>
      {/* edit banner modal */}
    </div>
  );
};

export default ManageSchool;
