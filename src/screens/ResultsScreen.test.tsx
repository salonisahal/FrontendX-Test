import React from 'react';
import { render } from '@testing-library/react-native';
import ResultsScreen from './ResultsScreen';
test('renders without crashing', () => { render(<ResultsScreen {...({ navigation: { replace: jest.fn(), reset: jest.fn() }, route: { key: 'results', name: 'Results', params: { resultId: 'r1', categoryId: 'science', score: 4, totalQuestions: 5 } } } as any)} />); });
