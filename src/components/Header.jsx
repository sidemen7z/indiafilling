import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import styles from './Header.module.css';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [activeSubMenu, setActiveSubMenu] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleDropdown = (index) => {
    setActiveDropdown(activeDropdown === index ? null : index);
  };

  const menuItems = [
    {
      label: 'Business Setup',
      type: 'mega',
      columns: [
        {
          header: 'Business Structures',
          items: [
            { name: 'Proprietorship', path: '/proprietorship', icon: 'fa-user' },
            { name: 'Partnership Firm', path: '/partnership', icon: 'fa-user-group' },
            { name: 'One Person Company', path: '/opc', icon: 'fa-user-tie' },
            { name: 'Limited Liability Partnership', path: '/llp', icon: 'fa-building' },
            { name: 'Private Limited Company', path: '/plc', icon: 'fa-city' },
          ]
        },
        {
          header: 'NGO & Special Entities',
          items: [
            { name: 'Trust Registration', path: '/trust', icon: 'fa-hand-holding-heart' },
            { name: 'Society Registration', path: '/society', icon: 'fa-users' },
            { name: 'Section 8 Company', path: '/section-8', icon: 'fa-landmark' }, // Placeholder if needed
          ]
        }
      ]
    },
    {
      label: 'Tax & Compliance',
      type: 'mega',
      columns: [
        {
          header: 'GST Services',
          items: [
            { name: 'GST Registration', path: '/gst-registration', icon: 'fa-file-invoice' },
            { name: 'GST Filing', path: '/gst-filing', icon: 'fa-file-signature' },
            { name: 'LUT Filing', path: '/lut-filing', icon: 'fa-globe' },
            { name: 'GST Cancellation', path: '/gst-cancellation', icon: 'fa-ban' },
          ]
        },
        {
          header: 'Tax & Accounting',
          items: [
            { name: 'ITR Filing', path: '/itr-filing', icon: 'fa-file-invoice-dollar' },
            { name: 'TDS Return Filing', path: '/tds-return', icon: 'fa-percent' },
            { name: 'Accounting Services', path: '/accounting', icon: 'fa-calculator' },
            { name: 'Professional Tax Reg', path: '/professional-tax-reg', icon: 'fa-briefcase' },
          ]
        }
      ]
    },
    {
      label: 'Licenses & IP',
      type: 'mega',
      columns: [
        {
          header: 'Government Reg.',
          items: [
            { name: 'Udyam Registration', path: '/udyam', icon: 'fa-industry' },
            { name: 'Startup India', path: '/startup-india', icon: 'fa-rocket' },
            { name: 'Import Export Code', path: '/import-export', icon: 'fa-ship' },
            { name: 'Digital Signature', path: '/digital-signature', icon: 'fa-key' },
          ]
        },
        {
          header: 'Trade & Food',
          items: [
            { name: 'FSSAI Registration', path: '/fssai', icon: 'fa-utensils' },
            { name: 'Trade License', path: '/trade-license', icon: 'fa-store' },
            { name: 'Halal Certificate', path: '/halal', icon: 'fa-certificate' },
            { name: 'RCMC Registration', path: '/rcmc', icon: 'fa-passport' },
          ]
        },
        {
          header: 'Intellectual Property',
          items: [
            { name: 'Trademark Registration', path: '/trademark', icon: 'fa-registered' },
            { name: 'ISO Certification', path: '/iso', icon: 'fa-award' },
          ]
        }
      ]
    },
    {
      label: 'ISO & Certifications',
      type: 'mega',
      columns: [
        {
          header: 'Management System',
          items: [
            { name: 'ISO 9001:2015 (QMS)', path: '/iso-9001', icon: 'fa-check-circle' },
            { name: 'ISO 14001:2015 (EMS)', path: '/iso-14001', icon: 'fa-leaf' },
            { name: 'ISO 45001:2018 (OHS)', path: '/iso-45001', icon: 'fa-hard-hat' },
            { name: 'ISO 27001:2013 (ISMS)', path: '/iso-27001', icon: 'fa-shield-alt' },
            { name: 'ISO 22000:2018 (FSMS)', path: '/iso-22000', icon: 'fa-apple-alt' },
          ]
        },
        {
          header: 'Product Certification',
          items: [
            { name: 'CE Marking', path: '/ce-marking', icon: 'fa-globe-europe' },
            { name: 'ROHS Compliance', path: '/rohs', icon: 'fa-recycle' },
            { name: 'HACCP Certification', path: '/haccp', icon: 'fa-utensils' },
            { name: 'GMP Certification', path: '/gmp', icon: 'fa-pills' },
            { name: 'FSSC 22000', path: '/fssc-22000', icon: 'fa-certificate' },
          ]
        },
        {
          header: 'Specialized Standards',
          items: [
            { name: 'ISO 13485 (Medical)', path: '/iso-13485', icon: 'fa-briefcase-medical' },
            { name: 'IATF 16949 (Auto)', path: '/iatf-16949', icon: 'fa-car' },
            { name: 'ISO 50001 (Energy)', path: '/iso-50001', icon: 'fa-bolt' },
            { name: 'SA 8000 (Social)', path: '/sa-8000', icon: 'fa-users' },
          ]
        }
      ]
    }
  ];

  return (
    <>
      {/* Navbar */}
      <nav className={`${styles.navbar} ${isScrolled ? styles.scrolled : ''}`}>
        <div className="container">
          <div className={styles.navbarContent}>
            <Link to="/" className={styles.navbarLogo}>
              <img
                src="/img/newlogo.png"
                alt="India Dream Filings"
                onError={(e) => {
                  e.target.style.display = 'none';
                }}
              />
              <span className={styles.brandName}>India Dream Filings</span>
            </Link>

            <button
              className={styles.mobileMenuToggle}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle menu"
            >
              <span className={isMobileMenuOpen ? styles.open : ''}></span>
              <span className={isMobileMenuOpen ? styles.open : ''}></span>
              <span className={isMobileMenuOpen ? styles.open : ''}></span>
            </button>

            <div className={`${styles.navbarMenu} ${isMobileMenuOpen ? styles.active : ''}`}>
              {menuItems.map((item, index) => (
                <div
                  key={index}
                  className={styles.navItem}
                  onMouseEnter={() => {
                    if (!isMobileMenuOpen) {
                      setActiveDropdown(index);
                      setActiveSubMenu(0); // Reset to first sub-category
                    }
                  }}
                  onMouseLeave={() => !isMobileMenuOpen && setActiveDropdown(null)}
                >
                  <button
                    className={styles.navLink}
                    onClick={() => isMobileMenuOpen && toggleDropdown(index)}
                  >
                    {item.label}
                    <i className="fas fa-chevron-down"></i>
                  </button>

                  {/* Mega Menu Dropdown */}
                  <div className={`${styles.dropdownMenu} ${activeDropdown === index ? styles.show : ''}`}>

                    {/* Side Drawer Logic */}
                    {item.columns ? (
                      <>
                        {/* Left Sidebar */}
                        <div className={styles.dropdownSidebar}>
                          {item.columns.map((column, colIndex) => (
                            <div
                              key={colIndex}
                              className={`${styles.sidebarItem} ${activeSubMenu === colIndex ? styles.active : ''}`}
                              onMouseEnter={() => setActiveSubMenu(colIndex)}
                              onClick={(e) => {
                                e.stopPropagation(); // Prevent closing menu
                                setActiveSubMenu(colIndex);
                              }}
                            >
                              <span>{column.header}</span>
                              <i className="fas fa-chevron-right" style={{ fontSize: '10px', opacity: 0.5 }}></i>
                            </div>
                          ))}
                        </div>

                        {/* Right Content Area */}
                        <div className={styles.dropdownContentArea}>
                          {item.columns[activeSubMenu] && (
                            <>
                              <div className={styles.dropdownHeader}>{item.columns[activeSubMenu].header}</div>
                              <div className={styles.contentGrid}>
                                {item.columns[activeSubMenu].items.map((subItem, subIndex) => (
                                  <Link
                                    key={subIndex}
                                    to={subItem.path}
                                    className={styles.dropdownItem}
                                    onClick={() => setIsMobileMenuOpen(false)}
                                  >
                                    <i className={`fas ${subItem.icon || 'fa-circle'} fa-fw`}></i>
                                    {subItem.name}
                                  </Link>
                                ))}
                              </div>
                            </>
                          )}
                        </div>
                      </>
                    ) : (
                      /* Fallback for simple dropdowns */
                      <div className={styles.dropdownContentArea}>
                        <div className={styles.contentGrid}>
                          {item.items && item.items.map((subItem, subIndex) => (
                            <Link
                              key={subIndex}
                              to={subItem.path}
                              className={styles.dropdownItem}
                              onClick={() => setIsMobileMenuOpen(false)}
                            >
                              {subItem.name}
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}

                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Header;

