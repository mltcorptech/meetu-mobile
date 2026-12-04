import type { conversations } from './mock-data'

type Conversation = (typeof conversations)[number]

export function filterConversationsByQuery(items: readonly Conversation[], query: string): Conversation[] {
  const normalizedQuery = query.trim().toLocaleLowerCase()
  if (!normalizedQuery) return [...items]

  return items.filter((conversation) => {
    const searchableText = conversation.isGroup
      ? `${conversation.name} ${conversation.participants.map(({ name, handle }) => `${name} ${handle}`).join(' ')} ${conversation.preview}`
      : `${conversation.user.name} ${conversation.user.handle} ${conversation.preview}`
    return searchableText.toLocaleLowerCase().includes(normalizedQuery)
  })
}
