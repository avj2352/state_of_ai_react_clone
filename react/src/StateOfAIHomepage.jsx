import React, { useState } from 'react';
import {
  Box,
  Button,
  Container,
  CssBaseline,
  Drawer,
  IconButton,
  Link,
  List,
  ListItemButton,
  ListItemText,
  Stack,
  Typography,
  useMediaQuery,
  InputBase,
  createTheme,
  ThemeProvider,
  GlobalStyles,
  styled
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import TwitterIcon from '@mui/icons-material/Twitter';
import FacebookIcon from '@mui/icons-material/Facebook';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import EmailIcon from '@mui/icons-material/Email';

// --- Theme & Styles ---

const theme = createTheme({
  palette: {
    mode: 'dark',
    background: {
      default: '#182C36',
      paper: '#182C36',
    },
    primary: {
      main: '#76DFFF',
    },
    text: {
      primary: '#FFF6E6',
      secondary: 'rgba(255, 246, 229, 0.5)',
    },
    divider: 'rgba(255, 246, 229, 0.35)',
  },
  typography: {
    fontFamily: "'IBM Plex Mono', monospace",
    h1: {
      fontFamily: "'IBM Plex Mono', monospace",
      fontWeight: 800,
    },
    h2: {
      fontFamily: "'IBM Plex Mono', monospace",
      fontWeight: 800,
    },
    h3: {
      fontFamily: "'IBM Plex Mono', monospace",
      fontWeight: 800,
    },
    h4: {
      fontFamily: "'IBM Plex Mono', monospace",
      fontWeight: 800,
    },
    button: {
      fontFamily: "'IBM Plex Mono', monospace",
      fontWeight: 800,
      textTransform: 'none',
    },
    body1: {
      fontSize: '1rem',
      lineHeight: 1.7,
      fontWeight: 300,
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 0,
          border: '1px dashed #FFF6E6',
          color: '#FFF6E6',
          padding: '10px 20px',
          '&:hover': {
            borderStyle: 'solid',
            borderColor: '#76DFFF',
            color: '#76DFFF',
            backgroundColor: 'transparent',
          },
        },
      },
    },
    MuiLink: {
      styleOverrides: {
        root: {
          color: '#76DFFF',
          textDecoration: 'none',
          fontWeight: 800,
          '&:hover': {
            textDecoration: 'underline',
          },
        },
      },
    },
    MuiInputBase: {
      styleOverrides: {
        root: {
          border: '1px dashed rgba(255, 246, 229, 0.35)',
          padding: '5px 10px',
          color: '#FFF6E6',
          '&:focus-within': {
            borderColor: '#76DFFF',
            borderStyle: 'solid',
          },
        },
        input: {
          padding: '10px',
          '&::placeholder': {
            color: 'rgba(255, 246, 229, 0.5)',
            opacity: 1,
          },
        },
      },
    },
  },
});

const drawerWidth = 240;

const SidebarContainer = styled(Box)(({ theme }) => ({
  borderRight: `1px dashed ${theme.palette.divider}`,
  height: '100%',
  display: 'flex',
  flexDirection: 'column',
  backgroundColor: '#182C36',
}));

const SidebarHeader = styled(Box)(({ theme }) => ({
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  borderBottom: `1px dashed ${theme.palette.divider}`,
  minHeight: '67px',
  padding: theme.spacing(1),
}));

const NavLink = styled(ListItemButton)(({ theme, active }) => ({
  color: active ? '#76DFFF' : theme.palette.text.primary,
  fontWeight: active ? 800 : 400,
  '&:hover': {
    color: theme.palette.text.primary,
    backgroundColor: 'rgba(255, 246, 229, 0.1)',
    '& span::before': {
      transform: 'scaleX(1)',
    },
  },
  '& span': {
    position: 'relative',
    display: 'inline-block',
    '&::before': {
      content: '""',
      position: 'absolute',
      bottom: 0,
      left: 0,
      right: 0,
      height: '2px',
      backgroundColor: theme.palette.text.primary,
      transform: active ? 'scaleX(1)' : 'scaleX(0)',
      transformOrigin: 'bottom right',
      transition: 'transform 0.5s ease',
    },
  },
  '& span::before': {
    transformOrigin: active ? 'bottom right' : 'bottom left',
  },
}));

const SectionTitle = styled(Typography)(({ theme }) => ({
  color: theme.palette.text.primary,
  marginBottom: theme.spacing(2),
  fontWeight: 800,
  fontSize: '1.5rem',
}));

// --- Assets (SVG) ---

const MainLogo = () => (
  <svg viewBox="0 0 663 618" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', maxWidth: '600px' }}>
    <defs>
      <linearGradient id="paint0_linear" x1="525" y1="480.5" x2="525" y2="338" gradientUnits="userSpaceOnUse"><stop stopColor="#67DBFF"></stop><stop offset="1" stopColor="white"></stop></linearGradient>
      <linearGradient id="paint1_linear" x1="135.5" y1="495" x2="135.5" y2="429" gradientUnits="userSpaceOnUse"><stop stopColor="#67DBFF"></stop><stop offset="1" stopColor="white"></stop></linearGradient>
      <linearGradient id="paint2_linear" x1="153.5" y1="285" x2="153.5" y2="222.821" gradientUnits="userSpaceOnUse"><stop stopColor="#67DBFF"></stop><stop offset="1" stopColor="white"></stop></linearGradient>
      <linearGradient id="paint3_linear" x1="327" y1="68" x2="327" y2="552" gradientUnits="userSpaceOnUse"><stop stopColor="white"></stop><stop offset="1" stopColor="#66DAFF"></stop></linearGradient>
      <linearGradient id="paint4_linear" x1="327" y1="58" x2="327" y2="542" gradientUnits="userSpaceOnUse"><stop stopColor="white"></stop><stop offset="1" stopColor="#66DAFF"></stop></linearGradient>
      <linearGradient id="paint5_linear" x1="327" y1="48" x2="327" y2="532" gradientUnits="userSpaceOnUse"><stop stopColor="white"></stop><stop offset="1" stopColor="#66DAFF"></stop></linearGradient>
      <linearGradient id="paint6_linear" x1="327" y1="38" x2="327" y2="522" gradientUnits="userSpaceOnUse"><stop stopColor="white"></stop><stop offset="1" stopColor="#66DAFF"></stop></linearGradient>
      <linearGradient id="paint7_linear" x1="327" y1="28" x2="327" y2="512" gradientUnits="userSpaceOnUse"><stop stopColor="white"></stop><stop offset="1" stopColor="#66DAFF"></stop></linearGradient>
      <linearGradient id="paint8_linear" x1="327" y1="18" x2="327" y2="502" gradientUnits="userSpaceOnUse"><stop stopColor="white"></stop><stop offset="1" stopColor="#66DAFF"></stop></linearGradient>
    </defs>
    <path d="M451.187 111.8H526.581L584.265 466H528.605L518.485 395.666V396.678H455.235L445.115 466H393.503L451.187 111.8ZM511.907 348.608L487.113 173.532H486.101L461.813 348.608H511.907ZM585.969 111.8H641.629V466H585.969V111.8Z" fill="url(#paint0_linear)"></path>
    <path d="M9.98059 305.672H49.4194C62.2526 305.672 71.8775 309.115 78.2942 316.001C84.7108 322.887 87.9191 332.982 87.9191 346.284V429.387C87.9191 442.69 84.7108 452.785 78.2942 459.671C71.8775 466.557 62.2526 470 49.4194 470H9.98059V305.672ZM48.9498 446.525C53.1754 446.525 56.3837 445.273 58.5748 442.768C60.9223 440.264 62.0961 436.195 62.0961 430.561V345.111C62.0961 339.476 60.9223 335.407 58.5748 332.903C56.3837 330.399 53.1754 329.147 48.9498 329.147H35.8036V446.525H48.9498ZM105.35 305.672H175.776V329.147H131.173V372.577H166.621V396.052H131.173V446.525H175.776V470H105.35V305.672ZM183.824 305.672H209.881L226.784 433.144H227.253L244.156 305.672H267.866L242.982 470H208.708L183.824 305.672Z" fill="url(#paint1_linear)"></path>
    <path d="M10.383 107.186H33.8264L44.6634 226.172H45.1057L56.6062 107.186H83.1458L94.6463 226.172H95.0887L105.926 107.186H126.936L111.234 262H80.9342L69.876 157.611H69.4337L58.3755 262H26.0856L10.383 107.186ZM139.242 107.186H205.591V129.302H163.57V170.217H196.966V192.333H163.57V239.884H205.591V262H139.242V107.186ZM219.586 107.186H256.3C268.832 107.186 277.974 110.134 283.724 116.032C289.474 121.782 292.349 130.703 292.349 142.793V148.985C292.349 156.947 291.022 163.435 288.368 168.448C285.862 173.461 281.955 177.073 276.647 179.285V179.727C288.737 183.856 294.782 194.619 294.782 212.017V225.287C294.782 237.23 291.612 246.371 285.272 252.711C279.079 258.904 269.938 262 257.848 262H219.586V107.186ZM253.424 170.217C258.29 170.217 261.902 168.964 264.261 166.457C266.768 163.951 268.021 159.749 268.021 153.851V145.226C268.021 139.623 266.989 135.568 264.925 133.062C263.008 130.555 259.912 129.302 255.636 129.302H243.914V170.217H253.424ZM257.848 239.884C262.124 239.884 265.294 238.778 267.358 236.566C269.422 234.207 270.454 230.226 270.454 224.623V211.132C270.454 204.055 269.201 199.19 266.694 196.536C264.335 193.734 260.354 192.333 254.751 192.333H243.914V239.884H257.848Z" fill="url(#paint2_linear)"></path>
    <path d="M24.0675 62.72C20.3075 62.72 17.2275 62.04 14.8275 60.68C12.4275 59.28 10.4475 57.5 8.8875 55.34L12.5475 52.34C14.1875 54.38 15.9075 55.9 17.7075 56.9C19.5475 57.9 21.7275 58.4 24.2475 58.4C27.2875 58.4 29.6075 57.7 31.2075 56.3C32.8075 54.9 33.6075 52.94 33.6075 50.42C33.6075 48.38 33.0275 46.8 31.8675 45.68C30.7075 44.52 28.6875 43.7 25.8075 43.22L21.1275 42.44C19.0875 42.08 17.3675 41.54 15.9675 40.82C14.6075 40.1 13.5075 39.24 12.6675 38.24C11.8275 37.2 11.2275 36.08 10.8675 34.88C10.5075 33.64 10.3275 32.36 10.3275 31.04C10.3275 27.2 11.5875 24.3 14.1075 22.34C16.6275 20.38 20.0275 19.4 24.3075 19.4C27.6675 19.4 30.4875 19.96 32.7675 21.08C35.0875 22.2 36.9475 23.78 38.3475 25.82L34.8075 28.88C33.6475 27.36 32.2475 26.12 30.6075 25.16C28.9675 24.2 26.8475 23.72 24.2475 23.72C21.4075 23.72 19.2275 24.32 17.7075 25.52C16.1875 26.72 15.4275 28.52 15.4275 30.92C15.4275 32.8 15.9875 34.34 17.1075 35.54C18.2675 36.7 20.3275 37.54 23.2875 38.06L27.7875 38.84C29.8275 39.2 31.5475 39.74 32.9475 40.46C34.3475 41.18 35.4675 42.04 36.3075 43.04C37.1875 44.04 37.8075 45.16 38.1675 46.4C38.5275 47.64 38.7075 48.94 38.7075 50.3C38.7075 54.18 37.4275 57.22 34.8675 59.42C32.3475 61.62 28.7475 62.72 24.0675 62.72ZM62.6841 24.5V62H57.6441V24.5H43.6641V20.12H76.6641V24.5H62.6841ZM107.001 62L103.461 50.06H88.7606L85.2206 62H80.0006L92.8406 20.12H99.5006L112.341 62H107.001ZM96.3806 25.46H95.8406L89.9606 45.68H102.261L96.3806 25.46ZM134.637 24.5V62H129.597V24.5H115.617V20.12H148.617V24.5H134.637ZM155.494 62V20.12H181.294V24.5H160.534V38.6H180.574V42.98H160.534V57.62H181.294V62H155.494ZM240.047 62.72C237.487 62.72 235.287 62.24 233.447 61.28C231.607 60.28 230.087 58.86 228.887 57.02C227.687 55.18 226.807 52.92 226.247 50.24C225.687 47.56 225.407 44.5 225.407 41.06C225.407 37.66 225.687 34.62 226.247 31.94C226.807 29.22 227.687 26.94 228.887 25.1C230.087 23.26 231.607 21.86 233.447 20.9C235.287 19.9 237.487 19.4 240.047 19.4C242.607 19.4 244.807 19.9 246.647 20.9C248.487 21.86 250.007 23.26 251.207 25.1C252.407 26.94 253.287 29.22 253.847 31.94C254.407 34.62 254.687 37.66 254.687 41.06C254.687 44.5 254.407 47.56 253.847 50.24C253.287 52.92 252.407 55.18 251.207 57.02C250.007 58.86 248.487 60.28 246.647 61.28C244.807 62.24 242.607 62.72 240.047 62.72ZM240.047 58.34C241.727 58.34 243.147 58.02 244.307 57.38C245.467 56.7 246.427 55.76 247.187 54.56C247.947 53.36 248.487 51.92 248.807 50.24C249.167 48.52 249.347 46.6 249.347 44.48V37.64C249.347 35.56 249.167 33.66 248.807 31.94C248.487 30.22 247.947 28.76 247.187 27.56C246.427 26.36 245.467 25.44 244.307 24.8C243.147 24.12 241.727 23.78 240.047 23.78C238.367 23.78 236.947 24.12 235.787 24.8C234.627 25.44 233.667 26.36 232.907 27.56C232.147 28.76 231.587 30.22 231.227 31.94C230.907 33.66 230.747 35.56 230.747 37.64V44.48C230.747 46.6 230.907 48.52 231.227 50.24C231.587 51.92 232.147 53.36 232.907 54.56C233.667 55.76 234.627 56.7 235.787 57.38C236.947 58.02 238.367 58.34 240.047 58.34ZM263.423 62V20.12H289.823V24.5H268.463V38.6H288.023V42.98H268.463V62H263.423Z" fill="#93E6FF"></path>
    <path d="M502.023 551H464.743V544.12L483.383 527.32C486.103 524.867 488.343 522.36 490.103 519.8C491.863 517.187 492.743 514.44 492.743 511.56V510.6C492.743 507.24 491.863 504.653 490.103 502.84C488.343 500.973 485.729 500.04 482.263 500.04C478.849 500.04 476.209 500.92 474.343 502.68C472.529 504.387 471.169 506.68 470.263 509.56L464.263 507.32C464.796 505.667 465.516 504.067 466.423 502.52C467.383 500.92 468.583 499.507 470.023 498.28C471.463 497.053 473.196 496.067 475.223 495.32C477.303 494.573 479.703 494.2 482.423 494.2C485.196 494.2 487.649 494.6 489.783 495.4C491.969 496.2 493.783 497.32 495.223 498.76C496.716 500.2 497.836 501.907 498.583 503.88C499.383 505.853 499.783 508.013 499.783 510.36C499.783 512.493 499.463 514.493 498.823 516.36C498.236 518.227 497.383 520.013 496.263 521.72C495.196 523.427 493.889 525.107 492.343 526.76C490.849 528.36 489.169 529.96 487.303 531.56L471.703 545.16H502.023V551ZM531.031 551.96C527.618 551.96 524.685 551.32 522.231 550.04C519.778 548.707 517.751 546.813 516.151 544.36C514.551 541.907 513.378 538.893 512.631 535.32C511.885 531.747 511.511 527.667 511.511 523.08C511.511 518.547 511.885 514.493 512.631 510.92C513.378 507.293 514.551 504.253 516.151 501.8C517.751 499.347 519.778 497.48 522.231 496.2C524.685 494.867 527.618 494.2 531.031 494.2C534.445 494.2 537.378 494.867 539.831 496.2C542.285 497.48 544.311 499.347 545.911 501.8C547.511 504.253 548.685 507.293 549.431 510.92C550.178 514.493 550.551 518.547 550.551 523.08C550.551 527.667 550.178 531.747 549.431 535.32C548.685 538.893 547.511 541.907 545.911 544.36C544.311 546.813 542.285 548.707 539.831 550.04C537.378 551.32 534.445 551.96 531.031 551.96ZM531.031 546.12C533.271 546.12 535.191 545.693 536.791 544.84C538.391 543.933 539.671 542.68 540.631 541.08C541.645 539.48 542.391 537.56 542.871 535.32C543.351 533.027 543.591 530.467 543.591 527.64V518.52C543.591 515.747 543.351 513.213 542.871 510.92C542.391 508.627 541.645 506.68 540.631 505.08C539.671 503.48 538.391 502.253 536.791 501.4C535.191 500.493 533.271 500.04 531.031 500.04C528.791 500.04 526.871 500.493 525.271 501.4C523.671 502.253 522.365 503.48 521.351 505.08C520.391 506.68 519.671 508.627 519.191 510.92C518.711 513.213 518.471 515.747 518.471 518.52V527.64C518.471 530.467 518.711 533.027 519.191 535.32C519.671 537.56 520.391 539.48 521.351 541.08C522.365 542.68 523.671 543.933 525.271 544.84C526.871 545.693 528.791 546.12 531.031 546.12ZM531.031 527.8C529.165 527.8 527.858 527.427 527.111 526.68C526.418 525.933 526.071 525.027 526.071 523.96V522.2C526.071 521.133 526.418 520.227 527.111 519.48C527.858 518.733 529.165 518.36 531.031 518.36C532.898 518.36 534.178 518.733 534.871 519.48C535.618 520.227 535.991 521.133 535.991 522.2V523.96C535.991 525.027 535.618 525.933 534.871 526.68C534.178 527.427 532.898 527.8 531.031 527.8ZM597.96 551H560.68V544.12L579.32 527.32C582.04 524.867 584.28 522.36 586.04 519.8C587.8 517.187 588.68 514.44 588.68 511.56V510.6C588.68 507.24 587.8 504.653 586.04 502.84C584.28 500.973 581.667 500.04 578.2 500.04C574.787 500.04 572.147 500.92 570.28 502.68C568.467 504.387 567.107 506.68 566.2 509.56L560.2 507.32C560.733 505.667 561.453 504.067 562.36 502.52C563.32 500.92 564.52 499.507 565.96 498.28C567.4 497.053 569.133 496.067 571.16 495.32C573.24 494.573 575.64 494.2 578.36 494.2C581.133 494.2 583.587 494.6 585.72 495.4C587.907 496.2 589.72 497.32 591.16 498.76C592.653 500.2 593.773 501.907 594.52 503.88C595.32 505.853 595.72 508.013 595.72 510.36C595.72 512.493 595.4 514.493 594.76 516.36C594.173 518.227 593.32 520.013 592.2 521.72C591.133 523.427 589.827 525.107 588.28 526.76C586.787 528.36 585.107 529.96 583.24 531.56L567.64 545.16H597.96V551ZM643.049 501H618.089L616.489 522.36H617.049C618.435 520.493 619.982 519.027 621.689 517.96C623.395 516.84 625.742 516.28 628.729 516.28C631.182 516.28 633.422 516.68 635.449 517.48C637.529 518.227 639.315 519.347 640.809 520.84C642.302 522.333 643.475 524.147 644.329 526.28C645.182 528.36 645.609 530.76 645.609 533.48C645.609 536.2 645.182 538.707 644.329 541C643.475 543.24 642.222 545.187 640.569 546.84C638.915 548.44 636.915 549.693 634.569 550.6C632.222 551.507 629.555 551.96 626.569 551.96C624.222 551.96 622.115 551.693 620.249 551.16C618.435 550.627 616.809 549.907 615.369 549C613.982 548.093 612.755 547.08 611.689 545.96C610.622 544.84 609.662 543.667 608.809 542.44L613.849 538.6C614.595 539.72 615.342 540.733 616.089 541.64C616.889 542.547 617.795 543.347 618.809 544.04C619.822 544.68 620.969 545.187 622.249 545.56C623.529 545.933 625.022 546.12 626.729 546.12C630.569 546.12 633.502 545.08 635.529 543C637.609 540.92 638.649 538.04 638.649 534.36V533.72C638.649 530.04 637.609 527.16 635.529 525.08C633.449 523 630.462 521.96 626.569 521.96C623.902 521.96 621.822 522.413 620.329 523.32C618.889 524.227 617.555 525.347 616.329 526.68L610.649 525.88L612.649 495.16H643.049V501Z" fill="#93E6FF"></path>
    <path d="M645 68H438.5C418.801 68 402.034 82.3421 398.983 101.803L335.011 509.746C331.196 534.072 310.238 552 285.615 552H9" stroke="url(#paint3_linear)" strokeWidth="5"></path>
    <path d="M645 58H430.211C409.527 58 391.922 73.0592 388.718 93.4933L324.746 501.436C321.084 524.79 300.964 542 277.326 542H9" stroke="url(#paint4_linear)" strokeWidth="5"></path>
    <path d="M645 48H421.921C400.253 48 381.81 63.7762 378.453 85.1834L314.481 493.126C310.972 515.507 291.69 532 269.036 532H9" stroke="url(#paint5_linear)" strokeWidth="5"></path>
    <path d="M645 38H413.632C390.978 38 371.697 54.4933 368.188 76.8736L304.216 484.817C300.859 506.224 282.416 522 260.747 522H9" stroke="url(#paint6_linear)" strokeWidth="5"></path>
    <path d="M645 28H405.343C381.704 28 361.585 45.2104 357.923 68.5637L293.951 476.507C290.747 496.941 273.142 512 252.458 512H9" stroke="url(#paint7_linear)" strokeWidth="5"></path>
    <path d="M645 18H397.054C372.43 18 351.472 35.9275 347.658 60.2539L283.686 468.197C280.634 487.658 263.868 502 244.169 502H9" stroke="url(#paint8_linear)" strokeWidth="5"></path>
  </svg>
);

const SidebarLogo = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 1265 370" style={{ width: '45%', color: '#FFF6E6' }}>
    <path d="M487.343 326.544C487.343 301.244 491.391 279.655 499.487 261.776C507.583 243.56 522.089 223.489 543.003 201.562C563.581 179.635 577.749 160.913 585.507 145.396C593.603 129.879 597.651 113.687 597.651 96.82C597.651 81.64 595.121 71.1827 590.061 65.448C585.339 59.376 578.255 56.34 568.809 56.34C549.581 56.34 539.967 67.978 539.967 91.254V129.204H487.343V94.796C487.343 66.1227 494.427 44.196 508.595 29.016C522.763 13.4987 543.341 5.74 570.327 5.74C597.314 5.74 617.891 13.4987 632.059 29.016C646.227 44.196 653.311 66.1227 653.311 94.796C653.311 116.385 648.083 137.469 637.625 158.046C627.505 178.623 609.795 202.237 584.495 228.886C567.966 246.427 556.834 260.764 551.099 271.896C545.365 282.691 542.497 294.329 542.497 306.81V314.4H648.251V365H487.343V326.544ZM771.407 370.06C744.083 370.06 723.168 362.301 708.663 346.784C694.158 331.267 686.905 309.34 686.905 281.004V94.796C686.905 66.46 694.158 44.5333 708.663 29.016C723.168 13.4987 744.083 5.74 771.407 5.74C798.731 5.74 819.646 13.4987 834.151 29.016C848.656 44.5333 855.909 66.46 855.909 94.796V281.004C855.909 309.34 848.656 331.267 834.151 346.784C819.646 362.301 798.731 370.06 771.407 370.06ZM771.407 319.46C790.635 319.46 800.249 307.822 800.249 284.546V91.254C800.249 67.978 790.635 56.34 771.407 56.34C752.179 56.34 742.565 67.978 742.565 91.254V284.546C742.565 307.822 752.179 319.46 771.407 319.46ZM892.539 326.544C892.539 301.244 896.587 279.655 904.683 261.776C912.779 243.56 927.284 223.489 948.199 201.562C968.776 179.635 982.944 160.913 990.703 145.396C998.799 129.879 1002.85 113.687 1002.85 96.82C1002.85 81.64 1000.32 71.1827 995.257 65.448C990.534 59.376 983.45 56.34 974.005 56.34C954.777 56.34 945.163 67.978 945.163 91.254V129.204H892.539V94.796C892.539 66.1227 899.623 44.196 913.791 29.016C927.959 13.4987 948.536 5.74 975.523 5.74C1002.51 5.74 1023.09 13.4987 1037.25 29.016C1051.42 44.196 1058.51 66.1227 1058.51 94.796C1058.51 116.385 1053.28 137.469 1042.82 158.046C1032.7 178.623 1014.99 202.237 989.691 228.886C973.161 246.427 962.029 260.764 956.295 271.896C950.56 282.691 947.693 294.329 947.693 306.81V314.4H1053.45V365H892.539V326.544ZM1177.61 370.06C1150.63 370.06 1130.05 362.47 1115.88 347.29C1101.71 331.773 1094.63 309.677 1094.63 281.004V253.174H1147.25V285.052C1147.25 307.991 1156.87 319.46 1176.1 319.46C1195.32 319.46 1204.94 307.991 1204.94 285.052V205.61C1204.94 182.334 1195.32 170.696 1176.1 170.696C1156.87 170.696 1147.25 182.334 1147.25 205.61V208.646H1094.63L1104.75 10.8H1251.49V61.4H1154.34L1149.78 145.902H1150.8C1161.25 128.698 1177.28 120.096 1198.87 120.096C1219.11 120.096 1234.46 127.011 1244.91 140.842C1255.37 154.673 1260.6 174.744 1260.6 201.056V281.004C1260.6 309.677 1253.51 331.773 1239.35 347.29C1225.18 362.47 1204.6 370.06 1177.61 370.06Z" fill="#FFF6E6"></path><path d="M442.531 285.177C443 281.572 443.073 264.088 443.073 147.719V14.4075H451.74L451.632 148.945C451.624 159.426 451.618 169.106 451.612 178.05C451.546 280.09 451.542 286.208 450.15 291.991C450.061 292.36 449.966 292.727 449.866 293.118L449.865 293.121C449.731 293.644 449.586 294.209 449.429 294.875C441.484 328.797 416.529 352.879 382.148 359.764C370.736 362.035 355.857 362.252 344.301 360.269C320.176 356.195 300.494 342.46 288.035 321.011C285.507 316.649 281.895 308.934 280.053 303.959C278.067 298.624 263.838 258.897 248.056 214.484C241.809 196.855 223.174 145.304 219.057 134.093C208.006 104.207 205.695 99.2686 199.88 93.5367C195.727 89.427 191.141 87.4803 184.17 86.9035C176.695 86.2186 172.975 87.3361 168.533 91.4818C163.694 96.0602 160.552 101.684 155.713 114.554C147.328 136.932 104.882 255.838 66.636 364H57.6579C62.1469 351.242 69.7332 329.825 80.6674 299.02C82.1362 294.882 83.7369 290.37 85.3608 285.792L85.3793 285.74L85.3822 285.732C89.8207 273.219 94.4294 260.227 96.991 253.057C106.02 227.606 134.839 147.035 140.183 132.29C151.957 99.8454 153.871 95.5194 159.902 88.2013C163.874 83.3706 169.328 79.8378 174.564 78.7563C179.837 77.6387 188.215 78.3237 194.319 80.3785C202.95 83.2625 209.703 89.8596 214.867 100.386C219.021 108.894 232.997 146.818 262.249 229.084C287.601 300.318 288.829 303.671 291.574 309.475C303.744 335.394 324.799 350.319 352.787 352.879C366.077 354.104 381.101 352.338 392.513 348.156C404.178 343.902 413.062 338.242 421.476 329.627C433.033 317.766 440.256 302.517 442.531 285.177Z" fill="#FFF6E6"></path><path d="M47.1945 364C79.5497 272.567 117.252 166.668 129.963 131.605C141.556 99.5209 143.795 94.1495 148.526 87.0477C154.665 77.8911 161.671 72.3033 170.23 69.7077C173.047 68.8786 174.311 68.7344 179.44 68.5902C193.921 68.1937 204.503 72.087 213.423 81.1355C219.418 87.1558 223.499 94.3658 228.916 108.317C235.019 124.071 251.74 170.142 270.086 221.694C282.87 257.599 295.908 294.045 297.46 298.119C307.392 324.399 324.366 338.783 350.007 342.677C354.918 343.434 366.836 343.542 371.928 342.893C391.646 340.297 406.85 332.402 417.793 319.028C426.424 308.465 431.444 296.208 432.961 282.185C433.214 279.842 433.322 235.104 433.322 146.53V14.4074H429.169C426.171 14.4074 424.943 14.5156 424.835 14.84C424.727 15.0923 424.618 75.8002 424.546 149.774L424.474 284.24L423.643 287.665C420.971 299.02 416.42 307.961 409.414 315.675C397.786 328.473 381.715 334.89 361.31 334.89C346.829 334.89 335.453 331.465 325.63 324.075C321.296 320.83 317.793 317.189 314.326 312.359C311.906 308.934 307.681 301.111 306.02 296.857C304.936 294.081 294.102 263.908 279.476 222.775C252.498 146.998 237.583 106.262 232.78 95.3391C227.507 83.3346 219.671 73.7093 210.281 67.689C199.411 60.7314 181.859 58.0276 168.858 61.3081C154.954 64.805 142.964 76.413 135.055 94.0413C132.202 100.35 125.955 117.474 102.155 184.022C82.0568 240.252 48.256 335.433 38.2302 364H47.1945Z" fill="#FFF6E6"></path><path d="M27.6639 364C29.1224 360.011 31.2526 354.062 33.5746 347.471C37.2886 337.003 39.9753 329.432 42.3601 322.712L42.3758 322.668C48.0061 306.803 51.9607 295.66 63.8021 262.25C104.503 147.647 122.451 97.9707 126.135 89.8596C137.872 63.8316 156.688 50.0606 180.451 50.0967C200.711 50.1327 217.287 57.3066 229.205 71.1858C234.441 77.3142 238.956 84.6684 242.278 92.4551C247.515 104.748 262.105 144.655 289.226 220.756C295.149 237.447 303.13 259.762 306.922 270.361C309.571 277.693 312.029 284.577 313.436 288.517L313.439 288.525C314.064 290.276 314.481 291.444 314.615 291.81C315.734 295.019 320.212 303.707 322.199 306.483C330.794 318.451 342.278 324.291 358.746 325.048C371.819 325.625 384.568 322.453 393.741 316.36C403.853 309.619 410.425 299.849 413.748 286.583L414.723 282.798L414.904 14.4074H406.597V145.52C406.597 232.184 406.453 277.787 406.236 279.914C405.081 289.9 400.097 300.03 393.38 305.906C387.71 310.881 382.329 313.512 373.914 315.459C369.689 316.432 358.602 316.793 353.762 316.144C339.75 314.269 330.36 306.699 324.077 292.387C322.596 288.998 315.229 268.594 295.98 214.484C264.813 126.991 252.715 94.3297 247.695 84.1637C236.139 60.7674 218.659 47.0685 195.149 42.8867C187.023 41.4447 176.406 41.2645 169.328 42.4902C156.471 44.6892 145.853 50.349 136.066 60.1546C126.821 69.4193 120.501 79.9459 114.254 96.6009C105.514 119.781 71.5666 214.844 22.8848 352.302C21.1668 357.108 19.6894 361.42 18.851 364H27.6639Z" fill="#FFF6E6"></path><path d="M387.168 282.437L387.999 279.914L388.179 14.4074H396.485L396.413 147.864C396.305 275.804 396.269 281.464 395.655 283.699C395.294 284.997 394.066 287.917 392.946 290.188C391.14 293.865 390.563 294.658 387.637 297.614C384.748 300.462 383.809 301.183 380.559 302.769C374.311 305.834 367.919 307.023 359.324 306.663C344.264 306.05 337.258 300.174 330.83 282.762C328.735 277.03 322.56 259.798 307.464 217.368C294.03 179.66 276.478 130.884 270.88 115.707C261.166 89.4269 257.157 79.9819 252.715 72.5557C240.761 52.6201 223.824 39.6422 202.914 34.4511C189.696 31.1345 174.131 30.9182 162.466 33.8743C151.596 36.6141 142.314 41.4808 133.286 49.1233C121.476 59.1812 112.412 73.4569 104.683 94.0774C98.1828 111.345 74.528 177.208 51.5955 241.881C49.6187 247.446 47.0529 254.672 44.4104 262.114L44.3796 262.201C41.1422 271.318 37.7926 280.752 35.272 287.845C31.9574 297.146 26.9453 311.304 22.5256 323.789L22.5253 323.79L22.5232 323.796C20.8281 328.584 19.2203 333.126 17.8288 337.053C11.2561 355.654 8.54752 362.864 8.11415 362.936C7.53632 363.045 1.50526 360.99 0.927437 360.485C0.603858 360.198 2.39207 355.159 33.4093 267.754L33.8274 266.575C80.9563 133.84 96.991 89.463 101.433 79.4772C115.409 47.9697 138.847 28.5389 168.244 24.1048C173.481 23.3117 185.001 23.1675 190.852 23.7803C219.346 26.8446 241.52 40.2551 257.193 63.8677C260.407 68.6623 263.802 74.8268 266.041 79.8377C270.953 90.869 286.698 133.768 313.965 210.338C325.485 242.747 337.8 277.174 339.425 281.536C341.845 288.097 345.059 293.072 348.345 295.343C351.776 297.722 358.566 298.84 365.391 298.155C373.192 297.398 377.742 295.596 381.642 291.666C384.207 289.107 385.832 286.403 387.168 282.437Z" fill="#FFF6E6"></path>
  </svg>
);

// --- Component ---

function StateOfAIHomepage() {
  const isLargeScreen = useMediaQuery('(min-width:1000px)');
  const isMediumScreen = useMediaQuery('(min-width:600px)');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [langMenuAnchor, setLangMenuAnchor] = useState(null);

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const navItems = [
    { label: 'Introduction', href: '#', active: true },
    { label: 'Demographics', href: '#' },
    { label: 'Model Providers', href: '#' },
    { label: 'IDEs & Editors', href: '#' },
    { label: 'Coding Assistants', href: '#' },
    { label: 'Code Generation', href: '#' },
    { label: 'Other Tools', href: '#' },
    { label: 'Usage', href: '#' },
    { label: 'Resources', href: '#' },
    { label: 'Opinions', href: '#' },
    { label: 'Conclusion', href: '#' },
    { label: 'Metadata', href: '#' },
    { label: 'About', href: '#' },
  ];

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <GlobalStyles
        styles={{
          body: {
            margin: 0,
            padding: 0,
            backgroundColor: '#182C36',
            color: '#FFF6E6',
            fontFamily: "'IBM Plex Mono', monospace",
          },
          '.highlight': {
             color: '#76DFFF'
          }
        }}
      />

      {/* Top Bar (Mobile) */}
      {!isLargeScreen && (
        <Box sx={{ position: 'sticky', top: 0, zIndex: 1100, height: '100vh', pointerEvents: 'none' }}>
           <IconButton
              onClick={toggleSidebar}
              sx={{
                pointerEvents: 'auto',
                position: 'absolute',
                top: 0,
                left: 0,
                color: 'text.primary',
                padding: '0.825rem 1rem 0.5rem 1rem',
                width: '5rem',
                height: '3.71rem',
                '&:hover': {
                  backgroundColor: 'background.default',
                },
                '&:focus': {
                   outline: '5px auto -webkit-focus-ring-color'
                }
              }}
              aria-label="Open menu"
            >
             <MenuIcon sx={{ fontSize: '2rem' }} />
            </IconButton>

            <Drawer
              anchor="left"
              open={sidebarOpen}
              onClose={toggleSidebar}
              PaperProps={{
                  sx: {
                      width: '100%',
                      backgroundColor: '#182C36',
                      backgroundImage: 'none',
                      pointerEvents: 'auto'
                  }
              }}
              sx={{ zIndex: 1200 }}
            >
               <SidebarContent navItems={navItems} onClose={toggleSidebar} isLargeScreen={isLargeScreen} />
            </Drawer>
        </Box>
      )}


      <Box sx={{ display: 'flex', minHeight: '100vh' }}>
        {/* Sidebar (Desktop) */}
        {isLargeScreen && (
          <Drawer
            variant="permanent"
            sx={{
              width: drawerWidth,
              flexShrink: 0,
              '& .MuiDrawer-paper': {
                width: drawerWidth,
                boxSizing: 'border-box',
                backgroundColor: '#182C36',
                borderRight: '1px dashed rgba(255, 246, 229, 0.35)',
              },
            }}
            open
          >
             <SidebarContent navItems={navItems} isLargeScreen={isLargeScreen} />
          </Drawer>
        )}

        {/* Main Content */}
        <Box component="main" sx={{ flexGrow: 1, minWidth: 0, display: 'flex', flexDirection: 'column' }}>
           <Container maxWidth="md" sx={{ py: 4, flexGrow: 1 }}>
              {/* Intro Section */}
              <Box sx={{ mb: 8 }}>
                <Box sx={{ display: 'flex', justifyContent: 'center', mb: 5 }}>
                    <MainLogo />
                </Box>

                <Box sx={{
                    typography: 'body1',
                    '& p': { mb: 2 },
                    '& ul': { mb: 2 },
                    '& strong': { fontWeight: 800 },
                    '& em': { fontStyle: 'italic' }
                }}>
                    <p>Does napping help with jetlag? What soldering iron should I buy? Where should I eat tonight? </p>
                    <p>Like many, I've started entrusting life's small – and sometimes not-so-small – questions to AI. But what about <em>writing code</em>? Is AI ready to take over, or should we hold on to our keyboards just a little bit longer?</p>
                    <p>Now open your favorite social media app and you'll find no shortage of developers willing to tell you all about how they routinely “vibe code” a whole app before breakfast. </p>
                    <p>Yet many questions still remain: </p>
                    <ul>
                    <li>How much are developers spending on AI? </li>
                    <li>Which tools are the most useful? </li>
                    <li>And what are developer's biggest pain points when it comes to actually leveraging AI to develop web apps?</li>
                    </ul>
                    <p>This first ever <strong>State of Web Dev AI</strong> survey answers all these questions and much more. What's more, we tried to also poll developers who still have their reservations about AI, in order to paint a more accurate picture of the current State of the AI ecosystem.</p>
                    <p>We hope you find the resulting report as interesting as we did!</p>
                    <p><em>Note that this survey is not affiliated with <Link href="#">The State of AI Report</Link> or the <Link href="#">Vercel State of AI survey</Link>.</em></p>
                    <p style={{ textAlign: 'right', fontWeight: 800 }}>– Sacha Greif</p>
                </Box>
              </Box>

              {/* Newsletter Section */}
              <Box sx={{ mb: 8, textAlign: 'center' }}>
                  <Typography variant="h3" sx={{ mb: 2, fontSize: '2rem' }}>Don't Miss the Next Survey</Typography>
                  <Typography sx={{ mb: 3 }}>Leave us your email and we’ll let you know when the next survey takes place.</Typography>
                  <Box component="form" sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
                      <InputBase
                        placeholder="Your Email"
                        sx={{ flexGrow: 1, maxWidth: '300px' }}
                      />
                      <Button type="submit">Notify Me</Button>
                  </Box>
              </Box>

              {/* Sponsors Section */}
              <Box sx={{ mb: 8 }}>
                  <Typography variant="h3" sx={{ textAlign: 'center', mb: 4, fontSize: '1.5rem', textTransform: 'uppercase', letterSpacing: '2px' }}>Our Partners</Typography>
                  <Stack spacing={4}>
                      <Sponsor
                        name="Neon"
                        imgSrc="https://assets.devographics.com/sponsors/neon.svg"
                        description="Unleash cutting-edge AI applications with Postgres."
                      />
                      <Sponsor
                        name="Google Chrome"
                        imgSrc="https://assets.devographics.com/sponsors/google.png"
                        description="Thanks to the Google Chrome team for supporting our work."
                      />
                      <Sponsor
                        name="TokyoDev"
                        imgSrc="https://assets.devographics.com/sponsors/tokyodev.svg"
                        description="Find your dream developer job in Japan today."
                      />
                  </Stack>
                  <Box sx={{ textAlign: 'center', mt: 4 }}>
                      <Link href="#" sx={{ color: 'text.primary', fontWeight: 400 }}>Become a partner</Link>
                  </Box>
              </Box>

              {/* Translators Section */}
              <Box sx={{ mb: 8 }}>
                 <Typography variant="h3" sx={{ textAlign: 'center', mb: 4, fontSize: '1.5rem' }}>Translation Help</Typography>
                 <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 3 }}>
                     <TranslationLocale locale="Español" translators={['timbergus', 'ezakto', 'fransyrcc']} />
                     <TranslationLocale locale="Galego" translators={['nunhes', 'oscarotero']} />
                     <TranslationLocale locale="Indonesia" translators={['ervinismu', 'algustionesa', 'KingSit3', 'Klrfl']} />
                     <TranslationLocale locale="日本語" translators={['myakura', 'Spice-Z']} />
                     <TranslationLocale locale="한국어" translators={['eterv', 'icepeng', 'Jcurver', 'firepunch', 'plrs9816', 'Heunsig', 'makepado', 'gunhoflash', 'suu3', 'zwonkim']} />
                     {/* Add more as needed based on content */}
                 </Box>
              </Box>

           </Container>

           {/* Footer */}
           <Box component="footer" sx={{ p: 4, borderTop: '1px solid rgba(255, 255, 255, 0.2)' }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexDirection: isMediumScreen ? 'row' : 'column', gap: 2 }}>
                  <Button
                    variant="text"
                    href="#"
                    sx={{
                        color: '#FFF6E6',
                        borderColor: '#FFF6E6',
                        '&:hover': {
                            borderColor: '#76DFFF',
                            color: '#76DFFF',
                        }
                    }}
                  >
                      Next: Demographics »
                  </Button>
                  <Box sx={{ textAlign: isMediumScreen ? 'right' : 'center', fontSize: '0.9rem', color: 'text.secondary' }}>
                      <Box>Questions? Found a bug? <Link href="#" sx={{ fontWeight: 400 }}>Leave an issue</Link>.</Box>
                      <Box>Join us on <Link href="#" sx={{ fontWeight: 400 }}>Discord</Link>.</Box>
                  </Box>
              </Box>
           </Box>

        </Box>
      </Box>
    </ThemeProvider>
  );
}

// --- Subcomponents ---

const SidebarContent = ({ navItems, onClose, isLargeScreen }) => (
    <SidebarContainer>
        <SidebarHeader>
             {!isLargeScreen && <Box sx={{ width: 50 }} />} {/* Spacer */}
             <SidebarLogo />
             {!isLargeScreen && (
                 <IconButton onClick={onClose} sx={{ width: 50, color: '#76DFFF' }}>
                     <CloseIcon />
                 </IconButton>
             )}
        </SidebarHeader>
        <Box sx={{ flexGrow: 1, overflowY: 'auto', p: 2 }}>
            <List component="nav">
                {navItems.map((item) => (
                    <NavLink key={item.label} active={item.active} onClick={onClose}>
                        <ListItemText primary={<span>{item.label}</span>} disableTypography />
                    </NavLink>
                ))}
            </List>
            <Box sx={{ mt: 2, borderTop: '1px dashed rgba(255, 246, 229, 0.35)', pt: 2 }}>
                <Typography variant="h6" sx={{ fontSize: '1rem', mb: 1 }}>Surveys available in:</Typography>
                <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 2 }}>
                    <Link href="#" sx={{ color: '#FFF6E6', fontWeight: 800 }}>English</Link>
                    <Link href="#" sx={{ color: '#FFF6E6', fontWeight: 400 }}>Español</Link>
                    <Link href="#" sx={{ color: '#FFF6E6', fontWeight: 400 }}>Galego</Link>
                    <Link href="#" sx={{ color: '#FFF6E6', fontWeight: 400 }}>Indonesia</Link>
                    {/* More locales... */}
                </Box>
                <Box sx={{ mt: 2, pt: 1, borderTop: '1px dashed rgba(255, 246, 229, 0.35)', fontSize: '0.8rem' }}>
                    <Link href="#" sx={{ color: '#76DFFF', fontWeight: 400 }}>Help us translate the surveys »</Link>
                </Box>
            </Box>
        </Box>

        {/* Social Share */}
        <Box sx={{
            borderTop: '1px dashed rgba(255, 246, 229, 0.35)',
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
        }}>
            <ShareButton icon={<TwitterIcon />} label="Twitter" />
            <ShareButton icon={<FacebookIcon />} label="Facebook" />
            <ShareButton icon={<LinkedInIcon />} label="LinkedIn" />
            <ShareButton icon={<EmailIcon />} label="Email" />
        </Box>
    </SidebarContainer>
);

const ShareButton = ({ icon, label }) => (
    <Box sx={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        p: 1.5,
        borderRight: '1px dashed rgba(255, 246, 229, 0.35)',
        cursor: 'pointer',
        color: '#FFF6E6',
        '&:hover': {
            color: '#76DFFF',
            backgroundColor: '#26495B'
        },
        '&:last-child': {
            borderRight: 'none'
        }
    }} title={`Share on ${label}`}>
        {icon}
    </Box>
);

const Sponsor = ({ name, imgSrc, description }) => (
    <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
        <Box
            component="a"
            href="#"
            sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                height: '100px',
                width: '200px',
                mb: 1
            }}
        >
            <img src={imgSrc} alt={name} style={{ maxWidth: '100%', maxHeight: '100%' }} />
        </Box>
        <Typography variant="body2">{description}</Typography>
    </Box>
);

const TranslationLocale = ({ locale, translators }) => (
    <Box>
        <Typography variant="subtitle1" sx={{ fontWeight: 800, borderBottom: '1px solid #FFF', mb: 1, display: 'inline-block' }}>{locale}</Typography>
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
            {translators.map((t, i) => (
                <span key={t}>
                    <Link href="#" sx={{ fontWeight: 400, color: 'text.secondary', fontSize: '0.9rem' }}>{t}</Link>
                    {i < translators.length - 1 && ', '}
                </span>
            ))}
        </Box>
    </Box>
);

export default StateOfAIHomepage;
