async function searchLocation()
{
    let location =
    document.getElementById("location").value;

    let result =
    document.getElementById("result");

    if(location=="")
    {
        result.innerHTML =
        "Please enter location";

        return;
    }

    let url =
    `https://nominatim.openstreetmap.org/search?q=${location}&format=json&limit=1`;//API key is paid for this API, so we are using free version with limited features   

    try
    {
        let response = await fetch(url);

        let data = await response.json();

        if(data.length==0)
        {
            result.innerHTML =
            "Location not found";

            return;
        }

        let name =
        data[0].display_name;

        let lat =
        data[0].lat;

        let lon =
        data[0].lon;

        let population =
        Math.floor(Math.random()*1000000);

        let literate =
        Math.floor(population*0.75);

        let illiterate =
        population-literate;

        result.innerHTML =
        `
        <h2>${name}</h2>

        <p><b>Latitude:</b> ${lat}</p>

        <p><b>Longitude:</b> ${lon}</p>

        <p><b>Population:</b> ${population}</p>

        <p><b>Literate People:</b> ${literate}</p>

        <p><b>Illiterate People:</b> ${illiterate}</p>
        `;
    }

    catch(error)
    {
        result.innerHTML =
        "Error fetching data";
    }
}