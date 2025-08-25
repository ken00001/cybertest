// import React from 'react';
import React, { useState, useEffect } from 'react';
// react-bootstrap
import { Row, Col, Card, Table } from 'react-bootstrap';

// third party
// import Chart from 'react-apexcharts';
import PerfectScrollbar from 'react-perfect-scrollbar';
import { Breadcrumb } from 'react-bootstrap';
// import { useNavigate } from 'react-router-dom';
// import { APP_PREFIX_PATH } from "../../config/constant";
// project import
// import OrderCard from '../../components/Widgets/Statistic/OrderCard';
// import SocialCard from '../../components/Widgets/Statistic/SocialCard';

// import uniqueVisitorChart from './chart/analytics-unique-visitor-chart';
// import customerChart from './chart/analytics-cuatomer-chart';
// import customerChart1 from './chart/analytics-cuatomer-chart-1';

// assets
// import avatar1 from '../../assets/images/user/avatar-1.jpg';
// import imgGrid1 from '../../assets/images/gallery-grid/img-grd-gal-1.jpg';
// import imgGrid2 from '../../assets/images/gallery-grid/img-grd-gal-2.jpg';
// import imgGrid3 from '../../assets/images/gallery-grid/img-grd-gal-3.jpg';

// ==============================|| DASHBOARD ANALYTICS ||============================== //
import { useNavigate } from 'react-router-dom';
import { APP_PREFIX_PATH, Url } from "../../config/constant";
import OrderCard from '../../components/Widgets/Statistic/OrderCard';
import axios from 'axios';
import Authentication from 'views/Pages/Authentication';

const DashAnalytics = () => {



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

  const [totaluser, setTotaluser] = useState(0);
  const [totalschool, setTotalschool] = useState(0);
  const [totaldegree, setTotaldegree] = useState(0);
  const [totalranking, setTotalranking] = useState(0);

  //handle navigation from dashboard
  const handleUserNavigation = () => {
    navigate('/user_list');
  }

  const handleRankingNavigation = () => {
    navigate('/manageranking')
  }

  const handleSchoolNavigation = () => {
    navigate('/manageschool')
  }

  const handleDegreeNavigation = () => {
    navigate('/managedegree')
  }

  const fetchUserCount = async () => {
    try {
      const response = await axios.get(`${Url}/getdashboarddata/user/`);
      setTotaluser(response.data.total_users);

    } catch (error) {
      console.error('Error fetching user count:', error);
    }
  };

  const fetchSchoolCount = async () => {
    try {
      const response = await axios.get(`${Url}/getdashboarddata/school`);
      setTotalschool(response.data.total_school);

    } catch (error) {
      console.error('Error fetching School count:', error);
    }
  };

  const fetchDegreeCount = async () => {
    try {
      const response = await axios.get(`${Url}/getdashboarddata/degree/`);
      setTotaldegree(response.data.total_degree);

    } catch (error) {
      console.error('Error fetching Degree count:', error);
    }
  };

  const fetchRankingCount = async () => {
    try {
      const response = await axios.get(`${Url}/getdashboarddata/ranking/`);
      setTotalranking(response.data.total_ranking);

    } catch (error) {
      console.error('Error fetching Ranking count:', error);
    }
  };

  useEffect(() => {
    fetchUserCount();
    fetchSchoolCount();
    fetchDegreeCount();
    fetchRankingCount();
  }, [token]);

  return (
    <React.Fragment>

      {/* <Authentication/> */}
      <Breadcrumb>
        <Breadcrumb.Item to="#">
          <i className="feather icon-home" />
        </Breadcrumb.Item>
        <Breadcrumb.Item to="#">Dashboard </Breadcrumb.Item>

      </Breadcrumb>


      <Row>
        {/* order cards */}
        <Col md={6} xl={3} style={{ cursor: 'pointer' }} onClick={handleUserNavigation}>
          <OrderCard
            params={{
              title: 'Total Users',
              class: 'bg-c-blue',
              icon: 'feather icon-user',
              primaryText: totaluser,
              // <Link to={`${APP_PREFIX_PATH}` + '/dashboard'}>Dashboard</Link>,
              // link: '/schools' 
              // secondaryText: 'This Month',
              // extraText: '351'
            }}
          />
        </Col>
        <Col md={6} xl={3} style={{ cursor: 'pointer' }} onClick={handleSchoolNavigation}>
          <OrderCard
            params={{
              title: 'Total School',
              class: 'bg-c-yellow',
              icon: 'feather icon-book',
              primaryText: totalschool,
              // secondaryText: 'This Month',
              // extraText: '3'
            }}
          />
        </Col>

        <Col md={6} xl={3} style={{ cursor: 'pointer' }} onClick={handleDegreeNavigation}>
          <OrderCard
            params={{
              title: 'Total Degree',
              class: 'bg-c-red',
              icon: 'feather icon-award',
              primaryText: totaldegree,
              // secondaryText: 'This Month',
              // extraText: '5'
            }}
          />
        </Col>
        <Col md={6} xl={3} style={{ cursor: 'pointer' }} onClick={handleRankingNavigation}>
          <OrderCard
            params={{
              title: 'Total Ranking',
              class: 'bg-c-green',
              icon: 'feather icon-star',
              primaryText: totalranking,
              // secondaryText: 'This Month',
              // extraText: '213'
            }}
          />
        </Col>



      </Row>
    </React.Fragment>
  );
};

export default DashAnalytics;
