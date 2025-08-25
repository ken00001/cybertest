import React, { useEffect, useState } from 'react';
import { Row, Col, Card, Table, Button, Modal } from 'react-bootstrap';
import { Dropdown, DropdownButton, Form, FormControl } from 'react-bootstrap';
import { FaEye, FaRegTrashAlt, FaPlus } from 'react-icons/fa';
import TablePagination from '@mui/material/TablePagination';
import './main.css';
import avatar1 from 'assets/images/user/avatar-1.jpg';
import { Breadcrumb } from 'react-bootstrap';
import { APP_PREFIX_PATH } from "../../config/constant";
import { useNavigate } from 'react-router-dom';
import { useLocation } from 'react-router-dom';
// import axios, { Axios } from 'axios';
import axios from 'axios';
import Authentication from './Authentication';

const ViewUser = () => {
  const navigate = useNavigate();
  const location = useLocation();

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
    
  const searchParams = new URLSearchParams(location.search);
  const ranking_user_id = searchParams.get('ranking_user_id');
  // console.log("ranking_user_id :" , ranking_user_id);
  const users = [
    { id: 1, email: 'test@gmail.com', name: 'Henri', one: '5', two: '3', three: '5', four: '3', status: 'Active', createDate: '14-05-2024 05:30:55', last: 'Wick', },
    { id: 2, email: 'demo@gmail.com', name: 'John', one: '1', two: '4', three: '5', four: '3', status: 'Active', createDate: '14-05-2024 05:30:55', last: 'Sina' },
    { id: 2, email: 'demo@gmail.com', name: 'John', one: '1', two: '4', three: '5', four: '3', status: 'Active', createDate: '14-05-2024 05:30:55', last: 'Jonson' },
    { id: 2, email: 'demo@gmail.com', name: 'John', one: '1', two: '4', three: '5', four: '3', status: 'Active', createDate: '14-05-2024 05:30:55', last: 'Chruise' },
    { id: 3, email: 'try@gmail.com', name: 'Maria', one: '5', two: '2', three: '5', four: '3', status: 'Active', createDate: '14-05-2024 05:30:55', last: 'Wick' },
    { id: 4, email: 'maria@gmail.com', name: 'Ross', one: '2', two: '1', status: 'Active', createDate: '14-05-2024 05:30:55' },
    { id: 5, email: 'alex@gmail.com', name: 'Alex', one: '3', two: '5', status: 'Active', createDate: '14-05-2024 05:30:55' },
    { id: 6, email: 'jane@gmail.com', name: 'Jane', one: '$5000', qty: '3', status: 'Active', createDate: '14-05-2024 05:30:55' },
    { id: 7, email: 'mark@gmail.com', name: 'Mark', one: '$5000', qty: '3', status: 'Active', createDate: '14-05-2024 05:30:55' },
  ];

  const [page, setPage] = useState(0);
  const rowsPerPage = 5;
  const [searchTerm, setSearchTerm] = useState('');
  const [show, setShow] = useState(false);
  const [show2, setShow2] = useState(false);
  const [selectedBanner, setSelectedBanner] = useState(null);

  const [rankingDetails, setRankingDetails] = useState([]);
  const [filteredRankingDetails, setFilteredRankingDetails] = useState([]);
  const [userToDelete, setUserToDelete] = useState(null);
  const [userToActivateDeactivate, setUserToActivateDeactivate] = useState(null);
  const [email, setEmail] = useState('User Email');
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

  const handleSearch = (event) => {
    setSearchTerm(event.target.value);
    filterResults(event.target.value);
  };

  const handleView = () => {
    navigate('/view-customer');
  };



  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  const handleClose2 = () => setShow2(false);
  const handleShow2 = () => setShow2(true);

  const handleDashboard = () => {
    // alert("dfds")
    navigate('/dashboard');
  }

  const handleManageUser = () => {
    // alert("dfds")
    navigate('/manageranking');
  }

  const fetchRankingDetails = async () => {
    try {
      const response = await axios.get(`https://meribhiapp.com/2024/ranking_eyerl/server/admin/getrankinguserdata/${ranking_user_id}`);
      const rankingDetail = response.data.data;

      setRankingDetails(rankingDetail);
      console.log("All Data :",rankingDetail)
    } catch (error) {
      console.error('Error fetching ranking details:', error);
      if (error.response) {
        console.log('Server Response Error:', error.response.data);
      } else if (error.request) {
        console.log('Request was made but no response received:', error.request);
      } else {
        console.log('Other Error:', error.message);
      }
    }
  }

  const getuserEmail = async (user_id) => {
    try {
      // Send user_id as part of the POST request body
      const response = await axios.post('https://meribhiapp.com/2024/ranking_eyerl/server/admin/getonlyemail/', {
        user_id: user_id, // pass user_id here
      });

      const email = response.data.data;
      console.log("User Email:", email);
      setEmail(email); // assuming setEmail is your state setter for email

    } catch (error) {
      console.error('Error fetching user email:', error);
      if (error.response) {
        console.log('Server Response Error:', error.response.data);
      } else if (error.request) {
        console.log('Request was made but no response received:', error.request);
      } else {
        console.log('Other Error:', error.message);
      }
    }

   
  }

  const user_id = rankingDetails?.user_id; // Make sure rankingDetails is populated first
  if (user_id) {
    getuserEmail(user_id);
  }

  useEffect(()=> {

     // Fetch ranking details first
  fetchRankingDetails();
  getuserEmail();
  
  // Assuming you get rankingDetails with user_id:
  // const user_id = rankingDetails?.user_id; // Make sure rankingDetails is populated first
  // if (user_id) {
  //   getuserEmail(user_id);
  // }

  },[])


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
        <Breadcrumb.Item to="#" onClick={handleDashboard}>Dashboard</Breadcrumb.Item>
        <Breadcrumb.Item to="#" onClick={handleManageUser}> Manage Ranking </Breadcrumb.Item>
        <Breadcrumb.Item to="#"> View User </Breadcrumb.Item>
      </Breadcrumb>
      <Row>
        <Col sm={12}>
          <Card>
            <Card.Header>
              {/* <h5>
                Ranked By
              </h5> */}
              <Form className="p-2">
                <Row className="justify-content-end">
                  <Col md={5}>
                   <h1>      </h1>
                  </Col>
                  <Col md={3}>
                    {/* <FormControl type="text" placeholder="Search " className="mr-sm-2" value={searchTerm} onChange={handleSearch} /> */}
                  </Col>
                </Row>
              </Form>
            </Card.Header>
            <Card.Body className="p-2">
              <div className="table-card" style={{ padding: '20px' }}>
                {/* List Container */}
                <div className="ranking-list">
                <h6 >
                    Ranked By : -
                    </h6>
                  {/* Each item will be a "list item" div */}
                  <div className="ranking-item mb-3 p-5 border rounded shadow-sm">
                    <h5 style={{ textAlign: 'center' }}> {email}  </h5>
                    <div className="ranking-item-detail">
                      <strong >First Name  :  </strong> {rankingDetails.first_name}
                    </div>
                    <div className="ranking-item-detail mt-1 ">
                      <strong >Last Name :</strong> {rankingDetails.last_name}
                    </div>
                    <div className="ranking-item-detail mt-1">
                      <strong>Gender :</strong> {rankingDetails.gender}
                    </div>
                    <div className="ranking-item-detail mt-1">
                      <strong>Same School :</strong> {rankingDetails.same_school}
                    </div>
                    <div className="ranking-item-detail mt-1">
                      <strong>School Name :</strong> {rankingDetails.school_name ? rankingDetails.school_name : "NA" }
                    </div>
                    <div className="ranking-item-detail mt-1">
                      <strong>Degree Name :</strong> {rankingDetails.degree_name ? rankingDetails.degree_name : "NA"}
                    </div> 
   <div className="ranking-item-detail mt-1">
                      <strong>Class Year :</strong> {rankingDetails.class_year}
                    </div>
 
                    <div className="ranking-item-detail mt-1">
                      <strong>Analytical and critical thinking :</strong> {rankingDetails.critical_thinking_skill}
                    </div>
                    <div className="ranking-item-detail mt-1">
                      <strong>Professionalism :</strong> {rankingDetails.professional_skill}
                    </div>
                    <div className="ranking-item-detail mt-1">
                      <strong>Team Skill :</strong> {rankingDetails.team_skill}
                    </div>
                    <div className="ranking-item-detail mt-1">
                      <strong>Motivation and Drive :</strong> {rankingDetails.motivation_skill}
                    </div>
                    <div className="ranking-item-detail mt-1">
                      <strong>Leadership skills :</strong> {rankingDetails.leadership_skill}
                    </div>
                    <div className="ranking-item-detail mt-1">
                      <strong>Company Person :</strong> {rankingDetails.company_person}
                    </div>
                    <div className="ranking-item-detail mt-1">
                      <strong>How strongly would you want them on your team :</strong> {rankingDetails.want_this_student}
                    </div>

                    <div className="ranking-item-detail mt-1">
                      <strong>Minority group :</strong> {rankingDetails.check_minority_group ? rankingDetails.check_minority_group : "I'm not sure"}
                    </div>

                    <div className="ranking-item-detail mt-1">
                      <strong>Create Date & Time :</strong> {formatDate(rankingDetails.createtime)}
                    </div>
                  </div>
                </div>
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

export default ViewUser;
