import React from 'react';

jest.mock('@react-native-async-storage/async-storage', () => ({ getItem: jest.fn(), setItem: jest.fn(), removeItem: jest.fn() }));
import { NavigationContainer } from '@react-navigation/native';
import { render } from '@testing-library/react-native';
import ProfileScreen from './ProfileScreen';
test('renders without crashing', () => { render(<NavigationContainer><ProfileScreen /></NavigationContainer>); });
