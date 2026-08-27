import React from 'react';

jest.mock('@react-native-async-storage/async-storage', () => ({ getItem: jest.fn(), setItem: jest.fn(), removeItem: jest.fn() }));
import { render } from '@testing-library/react-native';
import LoginScreen from './LoginScreen';
test('renders without crashing', () => { render(<LoginScreen {...({ navigation: { reset: jest.fn() }, route: { key: 'login', name: 'Login' } } as any)} />); });
