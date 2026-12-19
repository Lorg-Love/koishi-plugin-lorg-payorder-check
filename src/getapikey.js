export async function getapikey(Userid, ApiKey) {
    let response = await fetch(`https://api.lorgstudio.icu/api/apikey/add`, {
        method: "POST",
        headers: {
            "Authorization": "Bearer " + ApiKey,
            "Content-Type": "application/json",
        },
        body: JSON.stringify({"name":Userid,"level":1})
    });
    let data = await response.json();
    //console.log(data);
    return data
}