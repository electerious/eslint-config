export const App = ({ item }) => {
  item.name = 'Changed'
  return <span>{item.name}</span>
}
