import React, { useState } from "react";
import { Button, Nav, Offcanvas } from "react-bootstrap";
import { NavLink } from "react-router-dom";
import { MdOutlineLogout } from "react-icons/md";
import { MdDashboard } from "react-icons/md";
import { MdInventory } from "react-icons/md";
import { MdShoppingBag } from "react-icons/md";
import { FaBars } from "react-icons/fa";

//CSS
import "./adminSidebar.css";

export const AdminSidebar = () => {
  const [show, setShow] = useState(false);

  const handleClose = () => {
    setShow(false);
  };
  const handleShow = () => {
    setShow(true);
  };

  return (
    <>
      {/*Mobile  Toggle Button */}
      <Button variant="light" className="toggle-btn" onClick={handleShow}>
        <FaBars />
      </Button>

      {/* Desktop Sidebar */}
      <div className="admin-sidebar">
        <h3>ShopSphere</h3>

        <div className="sidebar-links">
          <NavLink className="nav-link" to="/admin">
            <MdDashboard /> Dashboard
          </NavLink>

          <NavLink className="nav-link" to="/admin/products">
            <MdInventory /> Products
          </NavLink>

          <NavLink className="nav-link" to="/admin/order">
            <MdShoppingBag /> Orders
          </NavLink>
        </div>

        <div className="logout-section">
          <Button className="logout-button">
            <MdOutlineLogout /> Logout
          </Button>
        </div>
      </div>

      {/* Mobile   Offcanvas */}
      <Offcanvas show={show} onHide={handleClose} placement="start">
        <Offcanvas.Header closeButton>
          <Offcanvas.Title>ShopSphere</Offcanvas.Title>
        </Offcanvas.Header>

        <Offcanvas.Body>
          <div className="sidebar-links">
            <NavLink className="nav-link" to="/admin">
              <MdDashboard /> Dashboard
            </NavLink>

            <NavLink className="nav-link" to="/admin/products">
              <MdInventory /> Products
            </NavLink>

            <NavLink className="nav-link" to="/admin/order">
              <MdShoppingBag /> Orders
            </NavLink>
          </div>

          <Button className="logout-button">
            <MdOutlineLogout /> Logout
          </Button>
        </Offcanvas.Body>
      </Offcanvas>
    </>
  );
};
