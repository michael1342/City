const cities = [
"Tokyo", "Delhi", "Shanghai", "Sao Paulo", "Mexico City", "Cairo", "Mumbai", "Beijing", "Dhaka", "Osaka",
"New York City", "Karachi", "Buenos Aires", "Chongqing", "Istanbul", "Kolkata", "Manila", "Lagos", "Rio de Janeiro", "Tianjin",
"Kinshasa", "Guangzhou", "Los Angeles", "Moscow", "Shenzhen", "Lahore", "Bangalore", "Paris", "Bogota", "Jakarta",
"Chennai", "Lima", "Bangkok", "Seoul", "Nagoya", "Hyderabad", "London", "Tehran", "Chicago", "Chengdu",
"Nanjing", "Wuhan", "Ho Chi Minh City", "Luanda", "Ahmedabad", "Kuala Lumpur", "Xi'an", "Hong Kong", "Dongguan", "Hangzhou",
"Foshan", "Shenyang", "Riyadh", "Baghdad", "Santiago", "Surat", "Madrid", "Suzhou", "Pune", "Harbin",
"Houston", "Dallas", "Toronto", "Dar es Salaam", "Miami", "Belo Horizonte", "Singapore", "Philadelphia", "Atlanta", "Fukuoka",
"Khartoum", "Barcelona", "Johannesburg", "Saint Petersburg", "Qingdao", "Dalian", "Washington, D.C.", "Yangon", "Alexandria", "Jinan",
"Guadalajara", "Ankara", "Chittagong", "Addis Ababa", "Casablanca", "Monterrey", "Nairobi", "Tel Aviv", "Salvador", "Rome",
"Kyiv", "Berlin", "Sydney", "Melbourne", "Montreal", "Athens", "Lisbon", "Prague", "Vienna", "Warsaw"
];

const search = document.getElementById('search')
const result = document.getElementById('resultList')
const selectedWords = document.getElementById('selectedCities')

let selected = []

const matching = (matches) => {
 result.innerHTML = ''
 let h4 = document.createElement('h4')
 matches.forEach(city => {
    let li = document.createElement('li')
    li.style.cursor = 'pointer'
     li.textContent = city
        
    selectedWords.appendChild(h4)
     //result.appendChild(li)
    li.addEventListener('click', () => {
       
      addCity(city)
      search.value = city
    })
result.appendChild(li)
 });
}

matching(cities)

const addCity = (city) => {
    if(!selected.includes(city)){
        selected.push(city);
        selectedWords.innerHTML = ''
        selected.forEach((city) => {
            let span = document.createElement('span')
            span.textContent = city
            selectedWords.appendChild(span)
        })
        
}
}




search.addEventListener('input', function() {
    const searchTerm = this.value.toLowerCase()
    const filteredCity = cities.filter((city) => city.toLowerCase().includes(searchTerm))
    matching(filteredCity)
})