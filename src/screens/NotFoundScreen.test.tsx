import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { render } from '@testing-library/react-native';
import NotFoundScreen from './NotFoundScreen';
test('renders without crashing', () => { render(<NavigationContainer><NotFoundScreen /></NavigationContainer>); });
