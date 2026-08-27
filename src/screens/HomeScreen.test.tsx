import React from 'react';

jest.mock('@react-native-async-storage/async-storage', () => ({ getItem: jest.fn(), setItem: jest.fn(), removeItem: jest.fn() }));
import { render } from '@testing-library/react-native';
import HomeScreen from './HomeScreen';
test('renders without crashing', () => { render(<HomeScreen {...({ navigation: { navigate: jest.fn() }, route: { key: 'home', name: 'Home' } } as any)} />); });
