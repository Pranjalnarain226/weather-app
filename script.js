const cityName = document.getElementById("cityName")
const temp = document.getElementById("temp")
const wind = document.getElementById("wind")
const time = document.getElementById("time")
const error = document.getElementById("error")
const dateTime = document.getElementById("dateTime")
const icon = document.getElementById("icon")

async function getCoordinates(city) {
  const res = await fetch(
    `https://geocoding-api.open-meteo.com/v1/search?name=${city}`
  )
  const data = await res.json()

  if (!data.results) throw new Error("City not found")

  return data.results[0]
}

async function getWeather(city) {
  try {
    error.innerText = "Loading..."
    cityName.innerText = city

    const loc = await getCoordinates(city)

    const res = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${loc.latitude}&longitude=${loc.longitude}&current_weather=true`
    )

    const data = await res.json()
    const w = data.current_weather

    temp.innerText = w.temperature + "°"
    wind.innerText = w.windspeed
    const dateObj = new Date(w.time)

const formattedTime = dateObj.toLocaleTimeString([], {
  hour: '2-digit',
  minute: '2-digit'
})

time.innerText = formattedTime
    dateTime.innerText = new Date().toDateString()

    // Simple icon logic
    if (w.temperature > 30) {
      icon.src = "https://cdn-icons-png.flaticon.com/512/869/869869.png" // sun
    } else {
      icon.src = "https://cdn-icons-png.flaticon.com/512/414/414825.png" // cloud
    }

    error.innerText = ""

  } catch (err) {
    error.innerText = "❌ City not found"
  }
}

document.getElementById("submit").addEventListener("click", (e) => {
  e.preventDefault()
  getWeather(document.getElementById("city").value)
})

getWeather("Delhi")