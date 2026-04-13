'use client'

import { ApolloClient, InMemoryCache, ApolloProvider, split, HttpLink, from } from '@apollo/client'
import { GraphQLWsLink } from '@apollo/client/link/subscriptions'
import { getMainDefinition } from '@apollo/client/utilities'
import { onError } from '@apollo/client/link/error'
import { createClient } from 'graphql-ws'

const GQL_URL = process.env.NEXT_PUBLIC_GRAPHQL_URL ?? 'http://localhost:4000/graphql'
const WS_URL = process.env.NEXT_PUBLIC_GRAPHQL_WS_URL ?? 'ws://localhost:4000/graphql'

const errorLink = onError(({ graphQLErrors, networkError }) => {
  if (graphQLErrors) {
    graphQLErrors.forEach(({ message }) => console.warn('[GraphQL error]', message))
  }
  if (networkError) {
    console.warn('[Network error] Backend not reachable:', networkError.message)
  }
})

const httpLink = new HttpLink({ uri: GQL_URL })

// Wrap WS in try/catch — if backend is down, subscriptions silently fail
let splitLink: any = httpLink
try {
  const wsLink = new GraphQLWsLink(
    createClient({
      url: WS_URL,
      shouldRetry: () => true,
      retryAttempts: 5,
      on: {
        error: (err) => console.warn('[WS] Connection error:', err),
      },
    })
  )

  splitLink = split(
    ({ query }) => {
      const def = getMainDefinition(query)
      return def.kind === 'OperationDefinition' && def.operation === 'subscription'
    },
    wsLink,
    httpLink,
  )
} catch (e) {
  console.warn('[Apollo] WS setup failed, falling back to HTTP only')
}

const client = new ApolloClient({
  link: from([errorLink, splitLink]),
  cache: new InMemoryCache(),
  defaultOptions: {
    watchQuery: { errorPolicy: 'all' },
    query: { errorPolicy: 'all' },
  },
})

export function ApolloWrapper({ children }: { children: React.ReactNode }) {
  return <ApolloProvider client={client}>{children}</ApolloProvider>
}
