import React, { useState, useEffect } from 'react';
import { Row, Col, Card, Table, Button, Modal } from 'react-bootstrap';
import { Dropdown, DropdownButton, Form, FormControl } from 'react-bootstrap';
import { FaRegTrashAlt, FaToggleOn } from 'react-icons/fa';
import { FaEye } from 'react-icons/fa';
import TablePagination from '@mui/material/TablePagination';
import './main.css';
import avatar1 from 'assets/images/user/avatar-1.jpg';
import { Breadcrumb } from 'react-bootstrap';
import { APP_PREFIX_PATH, Url } from "../../config/constant";
import { useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';
import axios from 'axios';
import { use } from 'react';
import Authentication from './Authentication';

const UserList = () => {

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

  const [userDetails, setUserDetails] = useState([]);
  const [filteredUserDetails, setFilteredUserDetails] = useState([]);
  const [userToDelete, setUserToDelete] = useState(null);
  const [userToActivateDeactivate, setUserToActivateDeactivate] = useState(null);
  const [viewUserId, setViewUserId] = useState(null);
 
  const fetchManageUserDetails = async () => {
    console.log("Hello Working");

    try {
      const response = await axios.get(`https://meribhiapp.com/2024/ranking_eyerl/server/admin/showuserlist`);

      const userDetail = response.data.data;
      console.log('Response data:', userDetail);

      setUserDetails(userDetail);
      setFilteredUserDetails(userDetail);// Initialize the filtered list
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
    fetchManageUserDetails();
  }, []);

  const users = [
    { id: 1, email: 'test@gmail.com', name: 'Henri', price: '$5000', qty: '3', status: 'Active', createDate: '14-05-2024 05:30:55' },
    { id: 2, email: 'demo@gmail.com', name: 'John', price: '$5000', qty: '3', status: 'Active', createDate: '14-05-2024 05:30:55' },
    { id: 3, email: 'try@gmail.com', name: 'Maria', price: '$5000', qty: '3', status: 'Active', createDate: '14-05-2024 05:30:55' },
    { id: 4, email: 'maria@gmail.com', name: 'Ross', price: '$5000', qty: '3', status: 'Active', createDate: '14-05-2024 05:30:55' },
    { id: 5, email: 'alex@gmail.com', name: 'Alex', price: '$5000', qty: '3', status: 'Active', createDate: '14-05-2024 05:30:55' },
    { id: 6, email: 'jane@gmail.com', name: 'Jane', price: '$5000', qty: '3', status: 'Active', createDate: '14-05-2024 05:30:55' },
    { id: 7, email: 'mark@gmail.com', name: 'Mark', price: '$5000', qty: '3', status: 'Active', createDate: '14-05-2024 05:30:55' },
  ];

  const [page, setPage] = useState(0);
  const rowsPerPage = 50;
  const [searchTerm, setSearchTerm] = useState('');
  const [show, setShow] = useState(false);
  const [show2, setShow2] = useState(false);
  const [show3, setShow3] = useState(false);



  const [selectedBanner, setSelectedBanner] = useState(null);

  const [bannerToDelete, setBannerToDelete] = useState(null);

  const [status, setStatus] = useState(0);


  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  // const handleSelect = (eventKey, event, user) => {
  //   if (eventKey === 'edit') {
  //     setSelectedBanner(user);
  //     handleShow2();
  //   } else {
  //     // Handle other dropdown item selections if needed
  //     console.log(`Selected item: ${eventKey}`);
  //   }
  // };



  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  const handleClose2 = () => setShow2(false);
  const handleClose3 = () => setShow3(false);
  const handleShow2 = () => setShow2(true);

  const handleDashboard = () => {
    // alert("dfds")
    navigate('/dashboard');
  }

  const handleView = (user_id) => {
    // const user_id = viewUserId;  // Ensure this has a valid value
    console.log("View User Id:", user_id);
  
    // Navigate to the URL with the user_id as a parameter
    navigate(`/viewrankedpeople/${user_id}`);
  };

  // useEffect(() => {
  //     handleView(); 
  // }, [] )

  // Function to handle action selection
  const handleActionChange = () => {
    // alert("sdfsd")
    if (eventKey === 'delete') {
      console.log('setUserToDelete', userToDelete);
      Swal.fire({
        icon: 'warning',
        title: 'Are you sure?',
        text: 'Do you want to Delete User?',
        showCancelButton: true,
        confirmButtonText: 'Ok',
        cancelButtonText: 'Cancel'
      }).then((result) => {
        if (result.isConfirmed) {
          deleteUser(user_id);
          fetchManageUserDetails();
        }
      });
    } else if (eventKey === 'View') {
      // const encode_user_id = encode(user_id);
      // // console.log('Url is link : ',`${APP_PREFIX_PATH}/view-customer/${encode_user_id}`);
      // const navigate_url=`${APP_PREFIX_PATH}/view-customer/${encode_user_id}`;
      // navigate(navigate_url);
      // console.log('view page',`${APP_PREFIX_PATH}/view-customer/${encode_user_id}`);
      // Handle view action if needed
    } else if (eventKey === 'activate') {
      console.log('userToActivateDeactivate', userToActivateDeactivate);
      Swal.fire({
        icon: 'warning',
        title: 'Are you sure?',
        text: status === 1 ? 'you want to deactivate this account?' : 'you want to activate this account?',
        showCancelButton: true,
        confirmButtonText: 'Ok',
        cancelButtonText: 'Cancel'
      }).then((result) => {
        if (result.isConfirmed) {
          ActivateDeactivate(user_id, status);
        }
      });
    } else {
      Swal.fire({
        icon: 'error', // Use 'error' to show the error icon
        title: 'Error', // Add a title for the error message
        text: 'Something went wrong', // Your error message
        confirmButtonText: 'Ok'
      }).then(() => {
        setOldPassword('');
        setNewPassword('');
        setConfirmPassword('');
      });
    }
  };

  // useEffect(() => {
  //   ShowUserdata();
  // });

  const handleDelete = () => {

  }


  //  const handleActionDelete = () => {
  //   // alert("hello")
  //   Swal.fire({
  //     icon: 'warning',
  //     title: 'Are you sure?',
  //     text: 'Do you want to Delete User?',
  //     showCancelButton: true,
  //     confirmButtonText: 'Ok',
  //     cancelButtonText: 'Cancel'
  //   })
  // }

  const handleActionActiveDeactive = () => {
    // alert("hello")
    Swal.fire({
      icon: 'warning',
      title: 'Are you sure?',
      text: 'you want to deactivate this account?',
      showCancelButton: true,
      confirmButtonText: 'Ok',
      cancelButtonText: 'Cancel'
    })
  }


  // const ShowUserdata = async() => {

  //   const response = axios.get('https://meribhiapp.com/2024/ranking_eyerl/server/admin/showuserlist/')
  //     console.log("User data : " , (await response).data.data)
  //     console.log("Single User Data :" ,  (await response).data.data[0].email );
  //     // console.log("Single User Data :" + user.data);

  // };

  const handleActionDelete = (user_id) => {
    Swal.fire({
      icon: 'warning',
      title: 'Are you sure?',
      text: 'Do you want to delete this User?',
      showCancelButton: true,
      confirmButtonText: 'Ok',
      cancelButtonText: 'Cancel'
    }).then((result) => {
      if (result.isConfirmed) {
        // If user clicked "Ok", execute the delete action
        DeleteUser(user_id);
        fetchManageUserDetails();
      } else {
        // If user clicked "Cancel", do nothing
        console.log("Delete operation was canceled.");
      }
    });
  };

  const DeleteUser = async (user_id) => {
    // console.log("Id Abhi : ", user_id);

    try {
      const response = await axios.post("https://meribhiapp.com/2024/ranking_eyerl/server/admin/delete_user", { user_id });

      // Handle success response here
      if (response.data.success) {
        Swal.fire({
          icon: 'success',
          title: 'Deleted!',
          text: 'The User has been deleted successfully.',
        });
        fetchManageUserDetails();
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
        text: 'An error occurred while deleting the User.',
      });
    }
  };

  const handleActiveToDeactive = (user_id, currentStatus) => {
    // Determine action and confirm text
    const actionText = currentStatus === 1 ? 'deactivate' : 'activate';
    const confirmText = currentStatus === 1
      ? 'Do you want to Deactivate this User?'
      : 'Do you want to Activate this User?';

    Swal.fire({
      icon: 'warning',
      title: 'Are you sure?',
      text: confirmText,
      showCancelButton: true,
      confirmButtonText: 'Ok',
      cancelButtonText: 'Cancel',
    }).then((result) => {
      if (result.isConfirmed) {
        // Proceed with active/deactive action
        ActiveDeactiveUser(user_id, currentStatus);
        fetchManageUserDetails();
      } else {
        console.log(`${actionText} operation was canceled.`);
      }
    });
    

  };

  const ActiveDeactiveUser = async (user_id, currentStatus) => {
    // Toggle active_flag (1 -> 0 or 0 -> 1)
    const newActiveFlag = currentStatus === 1 ? 0 : 1;

    try {
      // Call the API to activate/deactivate the user
      const response = await axios.post("https://meribhiapp.com/2024/ranking_eyerl/server/admin/active_deactive", {
        user_id,
        active_flag: newActiveFlag
      });

      // Handle success response
      if (response.data.success) {
        Swal.fire({
          icon: 'success',
          title: 'Success!',
          text: `The user has been ${newActiveFlag === 1 ? 'activated' : 'deactivated'} successfully.`,
          
        });
        fetchManageUserDetails();
      } else {
        Swal.fire({
          icon: 'error',
          title: 'Oops...',
          text: 'Something went wrong! Please try again.',
        });
      }
    } catch (error) {
      console.error('Error during activation/deactivation:', error);
      Swal.fire({
        icon: 'error',
        title: 'Oops...',
        text: 'An error occurred while updating the user status.',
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
      // const username = (user.username || '').toLowerCase();
      const email = (user.email || '').toLowerCase();
      const createtime = user.createtime ? formatDate(user.createtime).toLowerCase() : '';

      // Return whether any of the conditions match the lowercased filter
      return (
        // username.includes(lowercasedFilter) ||
        email.includes(lowercasedFilter) ||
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


  const emptyRows = rowsPerPage - Math.min(rowsPerPage, users.length - page * rowsPerPage);

  return (
    <div>
    {/* <Authentication/> */}
      <Breadcrumb>
        <Breadcrumb.Item to="#">
          <i className="feather icon-home" />
        </Breadcrumb.Item>
        <Breadcrumb.Item to="#" onClick={handleDashboard} >Dashboard</Breadcrumb.Item>
        <Breadcrumb.Item to="#"> Manage User </Breadcrumb.Item>
      </Breadcrumb>
      <Row>
        <Col sm={12}>
          <Card>
            <Card.Header>
              <Form className="p-2">
                <Row className="justify-content-end">
                  <Col md={3}>
                    <FormControl type="text" placeholder="Search " className="mr-sm-2" value={searchTerm} onChange={handleSearch} />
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
                      <th style={{ textAlign: 'center' }}>Email</th>
                      <th style={{ textAlign: 'center' }}>Status</th>
                      <th style={{ textAlign: 'center' }}>Create Date & Time</th>

                      {/* <th style={{ textAlign: 'center' }}> Quantity</th> */}
                      {/* <th style={{ textAlign: 'center' }}> Email </th> */}
                    </tr>
                  </thead>
                  <tbody>
                    {(rowsPerPage > 0 ? filteredUserDetails.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage) : filteredUserDetails).map((user, index) => (
                      <tr key={user.user_id}>
                        <td style={{ textAlign: 'center' }}>{page * rowsPerPage + index + 1}</td>

                        <td style={{ textAlign: 'center' }}>
                          <DropdownButton
                            title="Action"
                            id={`dropdown-${user.id}`}
                            onSelect={(eventKey) => handleActionChange(index, eventKey, user.user_id, user.status)}
                            className="btn-action"
                          >
                            <Dropdown.Item eventKey="view" onClick={() => { 
                                                                           setViewUserId(user.user_id);
                                                                           handleView(user.user_id)
                                                                           
                                                                         }} >
                              <FaEye className="icon" style={{ marginRight: '8px' }} /> View
                            </Dropdown.Item>
                            <Dropdown.Item
                              eventKey="activate"
                              onClick={() => {
                                setUserToActivateDeactivate(user.user_id);
                                handleActiveToDeactive(user.user_id, user.active_flag); // Pass the user_id and current active_flag
                              }}
                            >
                              <FaToggleOn className="icon" style={{ marginRight: '8px' }} />
                              Active/Deactive
                            </Dropdown.Item>

                            {/* <Dropdown.Item eventKey="delete" onClick={() => {
                              // Directly pass the degree_id here
                              setUserToDelete(user.user_id); // Optionally set the state if you need to use it elsewhere
                              handleActionDelete(user.user_id); // Pass the degree_id directly
                            }}>
                              <FaRegTrashAlt className="icon" style={{ marginRight: '8px' }} /> Delete
                            </Dropdown.Item> */}
                          </DropdownButton>
                        </td>

                        {/* <td style={{ textAlign: 'center' }}>
                        //  {user.name}
                        </td> */}
                        {/* <td style={{ textAlign: 'center' }}>
                         {user.price}
                        </td> */}

                        <td style={{ textAlign: 'center' }}>{user.email ? user.email : "NA"}</td>

                        <td style={{ textAlign: 'center' }}>
                          {user.active_flag == 1 ? <p className="btn-active">Active</p> : <p className="btn-deactive">Deactive</p>}
                        </td>

                        <td style={{ textAlign: 'center' }}>{formatDate(user.createtime)}</td>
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
      <Modal show={show3} onHide={handleClose3}>
        <Modal.Header closeButton>
          <Modal.Title style={{ fontSize: '17px' }}>Edit Banner</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            Are you sure
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose2}>
            Close
          </Button>
          <Button variant="primary" onClick={handleDelete}>
            Delete
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default UserList;
