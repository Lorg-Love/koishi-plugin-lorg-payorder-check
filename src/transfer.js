export async function transfer(order_id, Userid, id_type, newid, newid_type, ApiKey) {
    let response = await fetch(`https://api.lorgstudio.icu/api/whilelist/transfer`, {
        method: "PATCH",
        headers: {
            "Authorization": "Bearer " + ApiKey,
            "Content-Type": "application/json",
        },
        body: JSON.stringify({
            product_id: order_id,
            sender: { "userid": Userid, "userid_type": id_type },
            recipient: { "userid": newid, "userid_type": newid_type }
        })
    });
    let data = await response.json();
    //console.log(data);
    return data
}