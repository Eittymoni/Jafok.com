'use client';

import React, { cloneElement } from 'react';
import {
  Drawer,
  IconButton,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  Box,
  Typography,
  useTheme,
  useMediaQuery,
} from '@mui/material';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import {
  MdHome,
  MdPersonAdd,
  MdBookmark,
  MdLanguage,
  MdDescription,
  MdSecurity,
  MdSmartphone,
  MdSettings,
  MdOutlineFlightTakeoff,
  MdDirectionsRun,
} from 'react-icons/md';
import { RxCross2 } from 'react-icons/rx';
import { FaBook, FaHotel } from 'react-icons/fa';
import { GiTakeMyMoney } from 'react-icons/gi';
import { FaFaceSmileWink } from 'react-icons/fa6';
import { IconBaseProps } from 'react-icons';
import { MenuItem, MenuSidebarProps } from './MenuSidebar.interface';



const menuItems: MenuItem[] = [
  { icon: <MdHome size={20} />, label: 'Home', path: '/' },
  { icon: <MdPersonAdd size={20} />, label: 'Register', path: '/register' },
  { icon: <MdBookmark size={20} />, label: 'My Booking', path: '/booking' },
  { icon: <MdLanguage size={20} />, label: 'Language' },
  { icon: <GiTakeMyMoney size={20} />, label: 'Currency' },
  { icon: <MdOutlineFlightTakeoff size={20} />, label: 'Flight' },
  { icon: <FaHotel size={20} />, label: 'Hotel' },
  { icon: <MdDescription size={20} />, label: 'Visa' },
  { icon: <MdSecurity size={20} />, label: 'Insurance' },
  { icon: <MdDirectionsRun size={20} />, label: 'Activity' },
  { icon: <FaBook size={20} />, label: 'How to Book' },
  { icon: <MdSmartphone size={20} />, label: 'Mobile App' },
  { icon: <FaFaceSmileWink size={20} />, label: 'About Jafok' },
  { icon: <MdSettings size={20} />, label: 'Setting' },
];

const MenuSidebar: React.FC<MenuSidebarProps> = ({ isOpen, onClose }) => {
  const pathname = usePathname();
  const theme = useTheme();
  const isSmUp = useMediaQuery(theme.breakpoints.up('sm'));
  const anchorSide = isSmUp ? 'right' : 'left';

  return (
    <Drawer anchor={anchorSide} open={isOpen} onClose={onClose}>
      <Box sx={{ width: 260, height: '100vh', display: 'flex', flexDirection: 'column' }}>
        {/* Header */}
        <Box
          display="flex"
          justifyContent="space-between"
          alignItems="center"
          px={2}
          py={1.5}
          borderBottom="1px solid #e0e0e0"
        >
          <Typography variant="h6" fontWeight={600}>
            Menu
          </Typography>
          <IconButton onClick={onClose}>
            <RxCross2 />
          </IconButton>
        </Box>

        {/* Menu List */}
        <List>
          {menuItems.map((item, index) => {
            const isActive = item.path && pathname === item.path;

            // Cast to ReactElement<IconBaseProps> to safely pass color
            const iconWithColor = cloneElement(item.icon as React.ReactElement<IconBaseProps>, {
              color: isActive ? '#3ABFF0' : '#747474',
            });

            const content = (
              <>
                <ListItemIcon>{iconWithColor}</ListItemIcon>
                <Typography
                  sx={{
                    fontWeight: isActive ? 500 : 400,
                    color: isActive ? '#3ABFF0' : '#747474',
                    fontFamily: 'font-inter !important',
                  }}
                >
                  {item.label}
                </Typography>
              </>
            );

            return (
              <ListItem key={index} disablePadding>
                {item.path ? (
                  <Link href={item.path} onClick={onClose} style={{ width: '100%' }}>
                    <ListItemButton sx={{ backgroundColor: isActive ? '#E6F7FF' : 'transparent' }}>
                      {content}
                    </ListItemButton>
                  </Link>
                ) : (
                  <ListItemButton onClick={onClose}>{content}</ListItemButton>
                )}
              </ListItem>
            );
          })}
        </List>
      </Box>
    </Drawer>
  );
};

export default MenuSidebar;
