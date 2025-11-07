import React, { useEffect, useState, useCallback } from "react";
import { supabase } from "../supabase";
import PropTypes from "prop-types";
import SwipeableViews from "react-swipeable-views";
import { useTheme } from "@mui/material/styles";
import AppBar from "@mui/material/AppBar";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
// CardProject tidak lagi diperlukan
import TechStackIcon from "../components/TechStackIcon";
import Certificate from "../components/Certificate";
import AOS from "aos";
import "aos/dist/aos.css";
import { Award, Boxes } from "lucide-react"; 

// Komponen Tombol "See More/Less"
const ToggleButton = ({ onClick, isShowingMore }) => (
  <div className="flex justify-center mt-8">
    <button
      onClick={onClick}
      className="
        px-6 py-2.5
        text-slate-300 
        hover:text-white 
        text-sm 
        font-medium 
        transition-all 
        duration-300 
        ease-in-out
        flex 
        items-center 
        gap-2
        bg-white/5 
        hover:bg-white/10
        rounded-full
        border 
        border-white/10
        hover:border-white/20
        backdrop-blur-sm
        group
        relative
        overflow-hidden
        shadow-lg
      "
    >
      <span className="relative z-10 flex items-center gap-2">
        {isShowingMore ? "Tampilkan Lebih Sedikit" : "Tampilkan Lebih Banyak"}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={`
            transition-transform 
            duration-300 
            ${isShowingMore ? "group-hover:-translate-y-0.5" : "group-hover:translate-y-0.5"}
          `}
        >
          <polyline points={isShowingMore ? "18 15 12 9 6 15" : "6 9 12 15 18 9"}></polyline>
        </svg>
      </span>
      <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-purple-500/50 to-blue-500/50 transition-all duration-300 group-hover:w-full"></span>
    </button>
  </div>
);

// Komponen TabPanel
function TabPanel({ children, value, index, ...other }) {
  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`full-width-tabpanel-${index}`}
      aria-labelledby={`full-width-tab-${index}`}
      {...other}
    >
      {value === index && (
        <Box sx={{ p: { xs: 2, sm: 4 } }}>
          <Typography component="div">{children}</Typography>
        </Box>
      )}
    </div>
  );
}

TabPanel.propTypes = {
  children: PropTypes.node,
  index: PropTypes.number.isRequired,
  value: PropTypes.number.isRequired,
};

function a11yProps(index) {
  return {
    id: `full-width-tab-${index}`,
    "aria-controls": `full-width-tabpanel-${index}`,
  };
}

const techStacks = [
  { icon: "html.svg", language: "HTML" },
  { icon: "css.svg", language: "CSS" },
  { icon: "javascript.svg", language: "JavaScript" },
  { icon: "tailwind.svg", language: "Tailwind CSS" },
  { icon: "reactjs.svg", language: "ReactJS" },
  { icon: "vite.svg", language: "Vite" },
  { icon: "nodejs.svg", language: "Node JS" },
  { icon: "vercel.svg", language: "Vercel" },
  { icon: "SweetAlert.svg", language: "SweetAlert2" },
];

export default function FullWidthTabs() {
  const theme = useTheme();
  const [value, setValue] = useState(0);
  // State projects dan showAllProjects dihapus
  const [certificates, setCertificates] = useState([]);
  const [showAllCertificates, setShowAllCertificates] = useState(false);
  const isMobile = window.innerWidth < 768;
  const initialItems = isMobile ? 3 : 6;

  useEffect(() => {
    AOS.init({
      once: true,
      duration: 1000,
    });
  }, []);

  // PERUBAHAN: Fungsi fetchData hanya mengambil data certificates
  const fetchData = useCallback(async () => {
    try {
      const certificatesResponse = await supabase
        .from("certificates")
        .select("id, name, issuer, driveUrl")
        .order('id', { ascending: true });

      if (certificatesResponse.error) throw certificatesResponse.error;

      const certificateData = certificatesResponse.data || [];
      setCertificates(certificateData);
      localStorage.setItem("certificates", JSON.stringify(certificateData));
    } catch (error) {
      console.error("Error fetching data from Supabase:", error.message);
    }
  }, []);

  useEffect(() => {
    const cachedCertificates = localStorage.getItem('certificates');
    if (cachedCertificates) {
      setCertificates(JSON.parse(cachedCertificates));
    }
    fetchData();
  }, [fetchData]);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  const toggleShowMore = useCallback(() => {
    setShowAllCertificates(prev => !prev);
  }, []);

  const displayedCertificates = showAllCertificates ? certificates : certificates.slice(0, initialItems);

  return (
    <div className="relative w-full py-20 bg-[#030014] overflow-hidden" id="Portofolio">
      {/* Elemen Background Dekoratif */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-purple-700/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-700/20 rounded-full blur-3xl"></div>

      <div className="relative z-10 md:px-[10%] px-[5%]">
        {/* Header Section */}
        <div className="text-center pb-12" data-aos="fade-down" data-aos-duration="1000">
          <h2 className="text-4xl md:text-6xl font-bold text-center mx-auto text-transparent bg-clip-text bg-gradient-to-r from-[#6366f1] to-[#a855f7]">
            Portfolio Showcase
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-base md:text-lg mt-4">
            Jelajahi sertifikat dan teknologi yang telah saya pelajari dalam perjalanan pengembangan saya.
          </p>
        </div>

        <Box sx={{ width: "100%" }}>
          <AppBar
            position="static"
            elevation={0}
            sx={{
              bgcolor: "transparent",
              border: "1px solid rgba(255, 255, 255, 0.1)",
              borderRadius: "20px",
              padding: "4px",
              position: "relative",
              overflow: "hidden",
            }}
          >
            <Tabs
              value={value}
              onChange={handleChange}
              textColor="secondary"
              variant="fullWidth"
              sx={{
                "& .MuiTabs-indicator": {
                  display: 'flex',
                  justifyContent: 'center',
                  backgroundColor: 'transparent',
                  height: '100%',
                  bottom: 0,
                  '& > span': {
                    maxWidth: 0,
                    width: '100%',
                    backgroundColor: 'rgba(139, 92, 246, 0.2)',
                  },
                },
                "& .MuiTabs-indicatorSpan": {
                  maxWidth: '40%',
                  width: '100%',
                  backgroundColor: 'rgba(139, 92, 246, 0.3)',
                  borderRadius: '12px',
                },
                "& .MuiTab-root": {
                  fontSize: { xs: "0.9rem", md: "1rem" },
                  fontWeight: "600",
                  color: "#94a3b8",
                  textTransform: "none",
                  transition: "all 0.3s ease",
                  zIndex: 1,
                  borderRadius: "12px",
                  "&:hover": {
                    color: "#ffffff",
                    backgroundColor: "rgba(255, 255, 255, 0.05)",
                  },
                  "&.Mui-selected": {
                    color: "#fff",
                  },
                },
              }}
              TabIndicatorProps={{ children: <span className="MuiTabs-indicatorSpan" /> }}
            >
              {/* PERUBAHAN: Tab Projects dihapus, index disesuaikan */}
              <Tab icon={<Award className="mb-1 w-5 h-5" />} label="Certificates" {...a11yProps(0)} />
              <Tab icon={<Boxes className="mb-1 w-5 h-5" />} label="Tech Stack" {...a11yProps(1)} />
            </Tabs>
          </AppBar>

          <SwipeableViews
            axis={theme.direction === "rtl" ? "x-reverse" : "x"}
            index={value}
            onChangeIndex={setValue}
            containerStyle={{ transition: 'height 0.4s ease' }}
          >
            {/* PERUBAHAN: TabPanel Projects dihapus, index disesuaikan */}
            <TabPanel value={value} index={0} dir={theme.direction}>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {displayedCertificates.map((certificate, index) => (
                  <div
                    key={certificate.id || index}
                    data-aos="fade-up"
                    data-aos-duration="800"
                    data-aos-delay={index * 100}
                  >
                    <Certificate
                      name={certificate.name}
                      issuer={certificate.issuer}
                      driveUrl={certificate.driveUrl}
                    />
                  </div>
                ))}
              </div>
              {certificates.length > initialItems && (
                <ToggleButton onClick={toggleShowMore} isShowingMore={showAllCertificates} />
              )}
            </TabPanel>

            <TabPanel value={value} index={1} dir={theme.direction}>
              <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-8">
                {techStacks.map((stack, index) => (
                  <div
                    key={index}
                    data-aos="fade-up"
                    data-aos-duration="800"
                    data-aos-delay={index * 50}
                  >
                    <TechStackIcon TechStackIcon={stack.icon} Language={stack.language} />
                  </div>
                ))}
              </div>
            </TabPanel>
          </SwipeableViews>
        </Box>
      </div>
    </div>
  );
}