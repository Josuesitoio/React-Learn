import React from 'react';
import ReactTestRenderer, { act } from 'react-test-renderer';
import App from '../App';
import { TECH_ITEMS } from '../src/data/items';

jest.mock(
  'react-native-safe-area-context',
  () => require('react-native-safe-area-context/jest/mock').default,
);

describe('App', () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    act(() => {
      jest.runOnlyPendingTimers();
    });
    jest.useRealTimers();
  });

  test('renderiza todos los componentes de la lista inicialmente', async () => {
    let renderer!: ReactTestRenderer.ReactTestRenderer;

    await act(async () => {
      renderer = ReactTestRenderer.create(<App />);
    });

    const cards = renderer.root.findAll(
      node =>
        typeof node.props.testID === 'string' &&
        node.props.testID.startsWith('item-card-'),
    );
    const uniqueCardIds = new Set(cards.map(card => card.props.testID));
    expect(uniqueCardIds.size).toBe(TECH_ITEMS.length);

    const resultsCount = renderer.root.findByProps({ testID: 'results-count' });
    expect(resultsCount.props.children.join('')).toContain(
      `Mostrando ${TECH_ITEMS.length} de ${TECH_ITEMS.length} elementos`,
    );

    await act(async () => {
      renderer.unmount();
    });
  });

  test('actualiza el estado y filtra la lista al escribir en el input de búsqueda', async () => {
    let renderer!: ReactTestRenderer.ReactTestRenderer;

    await act(async () => {
      renderer = ReactTestRenderer.create(<App />);
    });

    const searchInput = renderer.root.findByProps({ testID: 'search-input' });

    await act(async () => {
      searchInput.props.onChangeText('useState');
    });

    const filteredCards = renderer.root.findAll(
      node =>
        typeof node.props.testID === 'string' &&
        node.props.testID.startsWith('item-card-'),
    );
    const uniqueFilteredIds = new Set(
      filteredCards.map(card => card.props.testID),
    );
    expect(uniqueFilteredIds.size).toBe(1);
    expect(uniqueFilteredIds.has('item-card-2')).toBe(true);

    const activeFilterBadge = renderer.root.findByProps({
      testID: 'active-filter-badge',
    });
    expect(activeFilterBadge).toBeTruthy();

    const clearButton = renderer.root.findByProps({
      testID: 'clear-search-button',
    });
    await act(async () => {
      clearButton.props.onPress();
    });

    const restoredCards = renderer.root.findAll(
      node =>
        typeof node.props.testID === 'string' &&
        node.props.testID.startsWith('item-card-'),
    );
    const uniqueRestoredIds = new Set(
      restoredCards.map(card => card.props.testID),
    );
    expect(uniqueRestoredIds.size).toBe(TECH_ITEMS.length);

    await act(async () => {
      renderer.unmount();
    });
  });

  test('muestra el estado vacío cuando la búsqueda no tiene coincidencias', async () => {
    let renderer!: ReactTestRenderer.ReactTestRenderer;

    await act(async () => {
      renderer = ReactTestRenderer.create(<App />);
    });

    const searchInput = renderer.root.findByProps({ testID: 'search-input' });

    await act(async () => {
      searchInput.props.onChangeText('no-existe-xyz');
    });

    const emptyState = renderer.root.findByProps({ testID: 'empty-state' });
    expect(emptyState).toBeTruthy();

    const resetButton = renderer.root.findByProps({
      testID: 'reset-search-button',
    });
    await act(async () => {
      resetButton.props.onPress();
    });

    const restoredCards = renderer.root.findAll(
      node =>
        typeof node.props.testID === 'string' &&
        node.props.testID.startsWith('item-card-'),
    );
    const uniqueRestoredIds = new Set(
      restoredCards.map(card => card.props.testID),
    );
    expect(uniqueRestoredIds.size).toBe(TECH_ITEMS.length);

    await act(async () => {
      renderer.unmount();
    });
  });
});
