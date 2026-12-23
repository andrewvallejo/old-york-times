export const getNews = async (section) => {
  return await fetch(`/.netlify/functions/news?section=${encodeURIComponent(section)}`)
    .then(response => {
      if (!response.ok) throw new Error(`Request failed with status ${response.status}`)
      return response.json()
    })
    .catch(error => console.error('Server Error: ' + error))
}
