import styled from 'styled-components';
import { motion } from 'framer-motion';
import { FiHome, FiSettings } from 'react-icons/fi';

export const Button = styled.button`
  padding: 10px 20px;
  border-radius: 4px;
  border: none;
  cursor: pointer;
`;

export const AnimatedBox = motion.div;

export const Icons = {
  Home: FiHome,
  Settings: FiSettings,
};

export default {
  Button,
  AnimatedBox,
  Icons,
};
