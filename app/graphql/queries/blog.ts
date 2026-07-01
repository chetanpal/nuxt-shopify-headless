export const BLOG_ARTICLES_QUERY = `
  query BlogArticles($first: Int!, $after: String) {
    blog(handle: "journal") {
      articles(first: $first, after: $after, sortKey: PUBLISHED_AT, reverse: true) {
        edges {
          cursor
          node {
            id
            handle
            title
            content
            contentHtml
            excerpt
            excerptHtml
            publishedAt
            image { url altText width height }
            authorV2 { name }
            blog { handle }
          }
        }
        pageInfo { hasNextPage endCursor }
      }
    }
  }
`

export const ARTICLE_BY_HANDLE_QUERY = `
  query ArticleByHandle($blogHandle: String!, $articleHandle: String!) {
    blog(handle: $blogHandle) {
      articleByHandle(handle: $articleHandle) {
        id
        handle
        title
        content
        contentHtml
        excerpt
        publishedAt
        image { url altText width height }
        authorV2 { name }
        blog { handle }
      }
    }
  }
`
