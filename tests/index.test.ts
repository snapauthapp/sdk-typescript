/**
 * @jest-environment jsdom
 */
import { SDK } from '../src'

test('beforeunload listener runs without error', () => {
  const addEventListener = jest.spyOn(window, 'addEventListener')
  new SDK('pubkey')
  const [event, listener] = addEventListener.mock.calls[0]
  expect(event).toBe('beforeunload')
  expect(() => (listener as EventListener).call(window, new Event('beforeunload'))).not.toThrow()
})
