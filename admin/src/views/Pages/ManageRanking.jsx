import React, { useState, useEffect } from 'react';
import { Row, Col, Card, Table, Button, Modal } from 'react-bootstrap';
import { Dropdown, DropdownButton, Form, FormControl } from 'react-bootstrap';
import { FaEye, FaRegTrashAlt } from 'react-icons/fa';
import TablePagination from '@mui/material/TablePagination';
import './main.css';
import avatar1 from 'assets/images/user/avatar-1.jpg';
import { Breadcrumb } from 'react-bootstrap';
import Swal from 'sweetalert2';
import { APP_PREFIX_PATH } from "../../config/constant";
import { useNavigate } from 'react-router-dom';
import axios, { Axios } from 'axios';
import Authentication from './Authentication';

const ManageRanking = () => {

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
    { id: 1, email: 'test@gmail.com', name: 'Henri', school: 'Duke', degree: 'MBA', year: '2023', createDate: '14-05-2024 05:30:55' },
    { id: 2, email: 'demo@gmail.com', name: 'John', school: 'Green Valley School', degree: 'B.Tech', year: '2024', createDate: '14-05-2024 05:30:55' },
    { id: 3, email: 'try@gmail.com', name: 'Maria', school: 'Vennila Sky School', degree: 'B.Tech', year: '2021', createDate: '14-05-2024 05:30:55' },
    { id: 4, email: 'maria@gmail.com', name: 'Ross', school: 'New York University', degree: 'MBA', year: '2023', createDate: '14-05-2024 05:30:55' },
    { id: 5, email: 'alex@gmail.com', name: 'Alex', school: 'Vennila Sky School', degree: 'MBA', year: '2022', createDate: '14-05-2024 05:30:55' },
    { id: 6, email: 'jane@gmail.com', name: 'Jane', price: '$5000', qty: '3', desc: 'Lorem ipsum dolor sit amet', createDate: '14-05-2024 05:30:55' },
    { id: 7, email: 'mark@gmail.com', name: 'Mark', price: '$5000', qty: '3', desc: 'Lorem ipsum dolor sit amet', createDate: '14-05-2024 05:30:55' },
    { id: 8, email: 'lucy@gmail.com', name: 'Lucy', price: '$5000', qty: '3', desc: 'Lorem ipsum dolor sit amet', createDate: '14-05-2024 05:30:55' },
    { id: 9, email: 'sam@gmail.com', name: 'Sam', price: '$5000', qty: '3', desc: 'Lorem ipsum dolor sit amet', createDate: '14-05-2024 05:30:55' },
    { id: 10, email: 'lisa@gmail.com', name: 'Lisa', price: '$5000', qty: '3', desc: 'Lorem ipsum dolor sit amet', createDate: '14-05-2024 05:30:55' },
    { id: 11, email: 'anna@gmail.com', name: 'Anna', price: '$5000', qty: '3', desc: 'Lorem ipsum dolor sit amet', createDate: '14-05-2024 05:30:55' },
    { id: 12, email: 'mike@gmail.com', name: 'Mike', price: '$5000', qty: '3', desc: 'Lorem ipsum dolor sit amet', createDate: '14-05-2024 05:30:55' },
    { id: 13, email: 'peter@gmail.com', name: 'Peter', price: '$5000', qty: '3', desc: 'Lorem ipsum dolor sit amet', createDate: '14-05-2024 05:30:55' },
    { id: 14, email: 'emily@gmail.com', name: 'Emily', price: '$5000', qty: '3', desc: 'Lorem ipsum dolor sit amet', createDate: '14-05-2024 05:30:55' },
    { id: 15, email: 'sara@gmail.com', name: 'Sara', price: '$5000', qty: '3', desc: 'Lorem ipsum dolor sit amet', createDate: '14-05-2024 05:30:55' },
    { id: 16, email: 'steve@gmail.com', name: 'Steve', price: '$5000', qty: '3', desc: 'Lorem ipsum dolor sit amet', createDate: '14-05-2024 05:30:55' },
    { id: 17, email: 'vicky@gmail.com', name: 'Vicky', price: '$5000', qty: '3', desc: 'Lorem ipsum dolor sit amet', createDate: '14-05-2024 05:30:55' },
    { id: 17, email: 'vicky@gmail.com', name: 'Vicky', price: '$5000', qty: '3', desc: 'Lorem ipsum dolor sit amet', createDate: '14-05-2024 05:30:55' },
    { id: 18, email: 'jack@gmail.com', name: 'Jack', price: '$5000', qty: '3', desc: 'Lorem ipsum dolor sit amet', createDate: '14-05-2024 05:30:55' },
    { id: 19, email: 'sophie@gmail.com', name: 'Sophie', price: '$5000', qty: '3', desc: 'Lorem ipsum dolor sit amet', createDate: '14-05-2024 05:30:55' },
    { id: 20, email: 'chris@gmail.com', name: 'Chris', price: '$5000', qty: '3', desc: 'Lorem ipsum dolor sit amet', createDate: '14-05-2024 05:30:55' }
  ];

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




  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  const handleClose2 = () => setShow2(false);
  const handleShow2 = () => setShow2(true);

  const handleDashboard = () => {
    // alert("dfds")
    navigate('/dashboard');
  }


  // const handleActionDelete = () => {
  //   // alert("hello")
  //   Swal.fire({
  //     icon: 'warning',
  //     title: 'Are you sure?',
  //     text: 'Do you want to delete User?',
  //     showCancelButton: true,
  //     confirmButtonText: 'Ok',
  //     cancelButtonText: 'Cancel'
  //   })
  // }

  const [rankingDetails, setRankingDetails] = useState([]);
  const [filteredRankingDetails, setFilteredRankingDetails] = useState([]);
  const [userToDelete, setUserToDelete] = useState(null);
  const [userToActivateDeactivate, setUserToActivateDeactivate] = useState(null);
  // const [selectedActions, setSelectedActions] = useState([]);

  const [myuserid, setMyuserid] = useState(null);
  const [myrankinguserid, setMyrankinguserid] = useState(null);
  const [allschool, setAllschool] = useState([]);
  const [alldegree, setAlldegree] = useState([]);

  const [selectedSchool, setSelectedSchool] = useState(null);
  const [selectedSchoolName, setSelectedSchoolName] = useState(null);

  const [selectedDegree, setSelectedDegree] = useState(null);
  const [selectedDegreeName, setSelectedDegreeName] = useState(null);

  const [selectedYear, setSelectedYear] = useState(null);

  const handleSchoolSelect = (school_id, school_name) => {
    console.log('dfsdf', school_id, school_name);

    setSelectedSchool(school_id);  // Ensure correct field is sent
    setSelectedSchoolName(school_name);
  };

  const handleDegreeSelect = (degree_id, degree_name) => {
    setSelectedDegree(degree_id);
    setSelectedDegreeName(degree_name)  // Ensure correct field is sent
  };

  const handleYearSelect = (year) => {
    setSelectedYear(year);
  };

  const fetchRankingDetails = async () => {
    try {
      const response = await axios.get("https://meribhiapp.com/2024/ranking_eyerl/server/admin/showrankinglist");

      const rankingDetail = response.data.data;

      console.log('Response data:', rankingDetail);

      setRankingDetails(rankingDetail);

      setFilteredRankingDetails(rankingDetail);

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
  }

  const fetchSchoolDegree = async () => {
    try {
      const response = await axios.get("https://meribhiapp.com/2024/ranking_eyerl/server/admin/getschoolyeardegree");
      console.log("ALL Schol  is :", response.data.schools);
      console.log("ALL  degree is :", response.data.degrees);
      setAlldegree(response.data.degrees);
      setAllschool(response.data.schools);


    } catch (err) {
      console.error('Error fetching manage user details:', err);
    }
  }

  useEffect(() => {
    fetchRankingDetails();
    fetchSchoolDegree();
  }, [])


  const handleActionDelete = (ranking_user_id) => {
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
        DeleteUser(ranking_user_id);
        fetchRankingDetails();
      } else {
        // If user clicked "Cancel", do nothing
        console.log("Delete operation was canceled.");
      }
    });
  };

  const DeleteUser = async (ranking_user_id) => {
    // console.log("Id De : ", ranking_user_id);

    try {
      const response = await axios.post("https://meribhiapp.com/2024/ranking_eyerl/server/admin/delete_ranking_user", { ranking_user_id });

      // Handle success response here
      if (response.data.success) {
        Swal.fire({
          icon: 'success',
          title: 'Deleted!',
          text: 'The User has been deleted successfully.',
        });
        fetchRankingDetails();
      } else {
        Swal.fire({
          icon: 'error',
          title: 'Oops...',
          text: 'Something went wrong! Please try again.',
        });
      }
    } catch (error) {
      console.error("Error deleting User:", error);
      Swal.fire({
        icon: 'error',
        title: 'Oops...',
        text: 'An error occurred while deleting the degree.',
      });
    }
  };

  const handleView = (ranking_user_id) => {

    // const ranking_user_id = myrankinguserid; 

    const url = `/viewuser?ranking_user_id=${ranking_user_id}`;

    navigate(url);
  }


  const handledegreeschoolsearch = async (e) => {
    e.preventDefault();
    // console.log('vikas');

    const data = new FormData();
    data.append('school_name', selectedSchool && selectedSchool || '');
    data.append('degree_name', selectedDegree && selectedDegree || '');
    data.append('class_year', selectedYear && selectedYear || '');
    // console.log('selectedSchool',selectedSchool);
    try {
      const response = await axios.post(
        "https://meribhiapp.com/2024/ranking_eyerl/server/admin/getDegreeSchoolSearch", data, {

        headers: {
          'Content-Type': 'multipart/form-data',
        },

      });

      if (response.data.success) {
        console.log("Response data:", response.data.data);
        setRankingDetails(response.data.data);
        setFilteredRankingDetails(response.data.data);


      } else {
        console.warn("No matching records found");
      }
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };


  const handleSearch = (event) => {
    const term = event.target.value;
    setSearchTerm(term);
    filterResults(term);

  }

  const filterResults = (searchTerm) => {
    const lowercasedFilter = (searchTerm || '').toLowerCase();

    const filtered = rankingDetails.filter((user) => {

      const first_name = (user.first_name || '').toLowerCase();
      const last_name = (user.last_name || '').toLowerCase();
      const school_name = (user.school_name || '').toLowerCase();
      const degree_name = (user.degree_name || '').toLowerCase();
      // const class_year = user.class_year || '').toLowerCase();
      // const class_year = user.class_year ? formatDate(user.class_year).toLowerCase() : '';
      // const class_year = user.class_year ? String(user.class_year).toLowerCase().includes(lowercasedFilter) : false;
      const createtime = user.createtime ? formatDate(user.createtime).toLowerCase() : '';

      return (
        first_name.includes(lowercasedFilter) ||
        school_name.includes(lowercasedFilter) ||
        last_name.includes(lowercasedFilter) ||
        // class_year.includes(lowercasedFilter) ||
        degree_name.includes(lowercasedFilter) ||
        createtime.includes(lowercasedFilter)
      );
    });

    // Update the state with the filtered results
    setFilteredRankingDetails(filtered);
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

  const emptyRows = rowsPerPage - Math.min(rowsPerPage, filteredRankingDetails.length - page * rowsPerPage);




  return (

    <div>
      {/* <Authentication/> */}
      <Breadcrumb>

        <Breadcrumb.Item to="#">
          <i className="feather icon-home" />
        </Breadcrumb.Item>
        <Breadcrumb.Item to="#" onClick={handleDashboard}>Dashboard</Breadcrumb.Item>
        <Breadcrumb.Item to="#"> Manage Ranking </Breadcrumb.Item>
      </Breadcrumb>


      <Row>

        <Col sm={12}>
          <Card>
            <Card.Header>

              <Form className="p-2">
                <Row className="justify-content-between align-items-center">
                  {/* Left - Dropdown Buttons */}


                  <Col md={6} className="d-flex gap-2">
                    {/* School Dropdown */}
                    <Dropdown>
                      <Dropdown.Toggle variant="primary">
                        {selectedSchoolName ? selectedSchoolName : "Select School"}
                      </Dropdown.Toggle>
                      <Dropdown.Menu>
                        {allschool.length > 0 ? (
                          allschool.map((school, index) => (
                            <Dropdown.Item key={index} onClick={() => handleSchoolSelect(school.school_id, school.school_name)}>
                              {school.school_name}
                            </Dropdown.Item>
                          ))
                        ) : (
                          <Dropdown.Item disabled>No schools available</Dropdown.Item>
                        )}
                      </Dropdown.Menu>
                    </Dropdown>

                    {/* Degree Dropdown */}
                    <Dropdown>
                      <Dropdown.Toggle variant="primary">
                        {selectedDegreeName ? selectedDegreeName : "Select Degree"}


                      </Dropdown.Toggle>
                      <Dropdown.Menu>
                        {alldegree.length > 0 ? (
                          alldegree.map((degree, index) => (
                            <Dropdown.Item key={index} onClick={() => handleDegreeSelect(degree.degree_id, degree.degree_name)}>
                              {degree.degree_name}
                            </Dropdown.Item>
                          ))
                        ) : (
                          <Dropdown.Item disabled>No degrees available</Dropdown.Item>
                        )}
                      </Dropdown.Menu>
                    </Dropdown>

                    {/* Year Dropdown */}
                    <Dropdown>
                      <Dropdown.Toggle variant="primary">
                        {selectedYear ? selectedYear : "Select Year"}
                      </Dropdown.Toggle>
                      <Dropdown.Menu>
                        <Dropdown.Item onClick={() => handleYearSelect(2026)}>2026</Dropdown.Item>
                        <Dropdown.Item onClick={() => handleYearSelect(2025)}>2025</Dropdown.Item>
                        <Dropdown.Item onClick={() => handleYearSelect(2024)}>2024</Dropdown.Item>
                        <Dropdown.Item onClick={() => handleYearSelect(2023)}>2023</Dropdown.Item>
                        <Dropdown.Item onClick={() => handleYearSelect(2022)}>2022</Dropdown.Item>
                        <Dropdown.Item onClick={() => handleYearSelect(2021)}>2021</Dropdown.Item>
                        <Dropdown.Item onClick={() => handleYearSelect(2020)}>2020</Dropdown.Item>
                        <Dropdown.Item onClick={() => handleYearSelect(2019)}>2019</Dropdown.Item>
                        <Dropdown.Item onClick={() => handleYearSelect(2018)}>2018</Dropdown.Item>
                        <Dropdown.Item onClick={() => handleYearSelect(2017)}>2017</Dropdown.Item>
                        <Dropdown.Item onClick={() => handleYearSelect(2016)}>2016</Dropdown.Item>
                        <Dropdown.Item onClick={() => handleYearSelect(2015)}>2015</Dropdown.Item>
                        <Dropdown.Item onClick={() => handleYearSelect(2014)}>2014</Dropdown.Item>
                        <Dropdown.Item onClick={() => handleYearSelect(2013)}>2013</Dropdown.Item>
                        <Dropdown.Item onClick={() => handleYearSelect(2012)}>2012</Dropdown.Item>
                        <Dropdown.Item onClick={() => handleYearSelect(2011)}>2011</Dropdown.Item>
                        <Dropdown.Item onClick={() => handleYearSelect(2010)}>2010</Dropdown.Item>
                        <Dropdown.Item onClick={() => handleYearSelect(2009)}>2009</Dropdown.Item>
                        <Dropdown.Item onClick={() => handleYearSelect(2008)}>2008</Dropdown.Item>
                        <Dropdown.Item onClick={() => handleYearSelect(2007)}>2007</Dropdown.Item>
                        <Dropdown.Item onClick={() => handleYearSelect(2006)}>2006</Dropdown.Item>
                        <Dropdown.Item onClick={() => handleYearSelect(2005)}>2005</Dropdown.Item>
                        <Dropdown.Item onClick={() => handleYearSelect(2004)}>2004</Dropdown.Item>
                        <Dropdown.Item onClick={() => handleYearSelect(2003)}>2003</Dropdown.Item>
                        <Dropdown.Item onClick={() => handleYearSelect(2002)}>2002</Dropdown.Item>
                        <Dropdown.Item onClick={() => handleYearSelect(2001)}>2001</Dropdown.Item>
                        <Dropdown.Item onClick={() => handleYearSelect(2000)}>2000</Dropdown.Item>

                      </Dropdown.Menu>
                    </Dropdown>

                    {/* Display Selected Data */}
                    <div className="selected-info pt-1">
                      <button className='rounded-2 bg-primary text-white' onClick={handledegreeschoolsearch} >Search</button>

                    </div>


                  </Col>






                  {/* Right - Search Bar */}
                  <Col md={3}>
                    <FormControl
                      type="text"
                      placeholder="Search"
                      className="mr-sm-2"
                      value={searchTerm}
                      onChange={handleSearch}
                    />
                  </Col>
                </Row>
              </Form>
            </Card.Header>
            <Card.Body className="p-0">
              <div className="table-card" style={{ height: 100 * filteredRankingDetails.length }}>
                <Table responsive hover>
                  <thead>
                    <tr>
                      <th style={{ textAlign: 'center' }}>S.No</th>
                      <th style={{ textAlign: 'center' }}>Action</th>
                      <th style={{ textAlign: 'center' }}>First Name</th>
                      <th style={{ textAlign: 'center' }}>Last Name</th>
                      <th style={{ textAlign: 'center' }}>School</th>
                      <th style={{ textAlign: 'center' }}>Degree</th>
                      <th style={{ textAlign: 'center' }}> Year </th>
                      <th style={{ textAlign: 'center' }}>Create Date & Time</th>
                    </tr>
                  </thead>
                  <tbody>
                    {(rowsPerPage > 0 ? filteredRankingDetails.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage) : filteredRankingDetails).map((user, index) => (
                      <tr key={user.id}>
                        <td style={{ textAlign: 'center' }}>{page * rowsPerPage + index + 1}</td>
                        <td style={{ textAlign: 'center' }}>
                          <DropdownButton title="Action" id={`dropdown-${user.id}`} onSelect={(eventKey, event) => handleSelect(eventKey, event, user)} className="btn-action">
                            <Dropdown.Item eventKey="view" onClick={() => {
                              setMyrankinguserid(user.ranking_user_id);
                              // setMyuserid(user.user_id);
                              handleView(user.ranking_user_id);
                            }} >
                              <FaEye className="icon" style={{ marginRight: '8px' }} /> View
                            </Dropdown.Item>

                            <Dropdown.Item eventKey="delete" onClick={() => {
                              // Directly pass the degree_id here
                              setUserToDelete(user.ranking_user_id); // Optionally set the state if you need to use it elsewhere
                              handleActionDelete(user.ranking_user_id); // Pass the degree_id directly
                            }}>
                              <FaRegTrashAlt className="icon" style={{ marginRight: '8px' }} /> Delete
                            </Dropdown.Item>
                          </DropdownButton>
                        </td>
                        <td style={{ textAlign: 'center' }}>
                          {user.first_name}
                        </td>
                        <td style={{ textAlign: 'center' }}>
                          {user.last_name}
                        </td>
                        <td style={{ textAlign: 'center' }}>
                          {user.school_name ? user.school_name : "NA"}
                        </td>
                        <td style={{ textAlign: 'center' }}> {user.degree_name ? user.degree_name : "NA"} </td>
                        <td style={{ textAlign: 'center' }}>{user.class_year}</td>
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
                  count={filteredRankingDetails.length}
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

export default ManageRanking;
