import React, { useState } from 'react';
import { Row, Col, Card, Table, Button, Modal } from 'react-bootstrap';
import { Dropdown, DropdownButton, Form, FormControl } from 'react-bootstrap';
import { FaEye, FaRegTrashAlt } from 'react-icons/fa';
import TablePagination from '@mui/material/TablePagination';
import './main.css';
import avatar1 from 'assets/images/user/avatar-1.jpg';
import { Breadcrumb } from 'react-bootstrap';
import { Link } from 'react-router-dom';

import { APP_PREFIX_PATH } from "../../config/constant";
import { useNavigate } from 'react-router-dom';
import Authentication from './Authentication';

const DeletedCustomer = () => {
  const navigate = useNavigate();
  const users = [
    { id: 1, email: 'maria@gmail.com', name: 'Henri', price: '$5000', qty:'3',status:'Deactive', createDate: '14-05-2024 05:30:55' },
    { id: 2, email: 'merry@gmail.com', name: 'John', price: '$5000',qty:'3' , status:'Deactive',createDate: '14-05-2024 05:30:55' },
    { id: 3, email: 'mike@gmail.com', name: 'Maria', price: '$5000', qty:'3' ,status:'Deactive', createDate: '14-05-2024 05:30:55' },
    { id: 4, email: 'alex@gmail.com', name: 'Ross', price: '$5000', qty:'3' ,status:'Deactive', createDate: '14-05-2024 05:30:55' },
    { id: 5, email: 'jake@gmail.com', name: 'Alex', price: '$5000', qty:'3' ,status:'Deactive', createDate: '14-05-2024 05:30:55' },
    { id: 6, email: 'jane@gmail.com', name: 'Jane', price: '$5000',qty:'3' , status:'Active', createDate: '14-05-2024 05:30:55' },
    { id: 7, email: 'mark@gmail.com', name: 'Mark', price: '$5000', qty:'3' ,status:'Active', createDate: '14-05-2024 05:30:55' },
   ];

  const [page, setPage] = useState(0);
  const rowsPerPage = 5;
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

  const handleSearch = (event) => {
    setSearchTerm(event.target.value);
    filterResults(event.target.value);
  };

  const handleView = () => {
    navigate('/view-customer');
  };

  const emptyRows = rowsPerPage - Math.min(rowsPerPage, users.length - page * rowsPerPage);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  const handleClose2 = () => setShow2(false);
  const handleShow2 = () => setShow2(true);

  const handleDashboard = () =>  {
    // alert("dfds")
    navigate(APP_PREFIX_PATH + '/dashboard'); 
  }

  const HandleViewClick = () =>  {
    // alert("dfds")
    navigate(APP_PREFIX_PATH + '/viewuser');
  }

  return (
    <div>
      <Breadcrumb>
      <Authentication/>
        <Breadcrumb.Item to="#">
          <i className="feather icon-home" />
        </Breadcrumb.Item>
        <Breadcrumb.Item to="#" onClick={handleDashboard}>Dashboard</Breadcrumb.Item>
        <Breadcrumb.Item to="#">Manage User</Breadcrumb.Item>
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
              <div className="table-card" style={{ height: '500px' }}>
                <Table responsive hover>
                  <thead>
                    <tr>
                      <th style={{ textAlign: 'center' }}>S.No</th>
                      <th style={{ textAlign: 'center' }}>Action</th>   
                      <th style={{ textAlign: 'center' }}>Email</th>
                      <th style={{ textAlign: 'center' }}>Status</th>
                      {/* <th style={{ textAlign: 'center' }}> Quantity</th> */}
                      {/* <th style={{ textAlign: 'center' }}> Email </th> */}
                      <th style={{ textAlign: 'center' }}>Delete Date & Time</th>
                    </tr>
                  </thead>
                  <tbody>
                    {(rowsPerPage > 0 ? users.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage) : users).map((user, index) => (
                      <tr key={user.id}>
                        <td style={{ textAlign: 'center' }}>{page * rowsPerPage + index + 1}</td>
                        <td style={{ textAlign: 'center' }}>
                          <DropdownButton title="Action" id={`dropdown-${user.id}`} onSelect={(eventKey, event) => handleSelect(eventKey, event, user)} className="btn-action">
                            {/* <Dropdown.Item eventKey="view">
                              <FaEye className="icon" style={{ marginRight: '8px' }} onClick={handleView} /> View
                            </Dropdown.Item> */}
                            
                            <Dropdown.Item eventKey="delete" onClick={HandleViewClick}>
                            {/* <Link
                                to={`${APP_PREFIX_PATH}/view-deleted-customer/${encode(user.user_id)}`}
                                className="dropdown-item"
                                  onClick={() => handleActionChange(index, 'View')}
                                id={`view-${user.user_id}`}
                              > */}
                                <FaEye className="icon" style={{ marginRight: '8px' }} />
                                View
                              {/* </Link> */}
                            </Dropdown.Item>
                          </DropdownButton>
                        </td>
                        {/* <td style={{ textAlign: 'center' }}>
                          {user.name}
                        </td> */}
                        <td style={{ textAlign: 'center' }}>
                         {user.email}
                        </td>
                        <td style={{ textAlign: 'center' }}>
                          {user.status == 1 ? <p className="btn-active">Active</p> : <p className="btn-deactive">Deactive</p>}
                        </td>
                        {/* <td style={{ textAlign: 'center' }}>{user.status}</td> */}
                        <td style={{ textAlign: 'center' }}>{user.createDate}</td>
                      </tr>
                    ))}
                    {emptyRows > 0 && (
                      <tr style={{ height: 53 * emptyRows }}>
                        <td colSpan={7} />
                      </tr>
                    )}
                  </tbody>
                </Table>   
                {/* <TablePagination
                  style={{ textAlign: 'right', marginTop: '10px' }}
                  labelRowsPerPage="Showing 1 to 20 of 20 entries:"
                  component="div"
                  count={users.length}
                  rowsPerPage={rowsPerPage}
                  page={page}
                  onPageChange={handleChangePage}
                  // rowsPerPageOptions={[5, 10, 25, 100]}
                /> */}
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

export default DeletedCustomer;
