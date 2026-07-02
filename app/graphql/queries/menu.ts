export const MENU_QUERY = `
  query Menu($handle: String!) {
    menu(handle: $handle) {
      handle
      title
      items {
        id
        title
        url
        items {
          id
          title
          url
        }
      }
    }
  }
`
