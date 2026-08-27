import React from 'react';

jest.mock('@react-native-async-storage/async-storage', () => ({ getItem: jest.fn(), setItem: jest.fn(), removeItem: jest.fn() }));
import { NavigationContainer } from '@react-navigation/native';
import { render } from '@testing-library/react-native';
import QuizScreen from './QuizScreen';

test('renders without crashing', () => {
  render(
    <NavigationContainer>
      <QuizScreen {...({ navigation: { replace: jest.fn(), goBack: jest.fn() }, route: { key: 'quiz', name: 'Quiz', params: { categoryId: 'science' } } } as any)} />
    </NavigationContainer>
  );
});
