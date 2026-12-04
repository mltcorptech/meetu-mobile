import assert from 'node:assert/strict'
import { test } from 'node:test'
import { conversations } from './mock-data.ts'
import { filterConversationsByQuery } from './search-conversations.ts'

test('inbox search returns all demo conversations for a blank query', () => {
  assert.equal(filterConversationsByQuery(conversations, '  ').length, conversations.length)
})

test('inbox search matches direct-message names and previews without case sensitivity', () => {
  assert.deepEqual(
    filterConversationsByQuery(conversations, 'HOW ARE YOU?').map(({ id }) => id),
    ['chat-1'],
  )
})

test('inbox search includes group names and participant handles', () => {
  assert.deepEqual(
    filterConversationsByQuery(conversations, 'cape town foodies').map(({ id }) => id),
    ['group-chat-3'],
  )
  assert.deepEqual(
    filterConversationsByQuery(conversations, '@lerato_m').map(({ id }) => id),
    ['group-chat-2', 'chat-4'],
  )
})
