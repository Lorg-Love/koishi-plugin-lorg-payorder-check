async function checkorder(order_id, Blogapikey) {
    let response = await fetch(`https://blog.lorgstudio.icu/wp-json/zibll-order-api/v1/orders?order_num=${order_id}&status=1`, {
        method: "GET",
        headers: {
            "X-API-Key": Blogapikey,
            "Content-Type": "application/json",
        },
    });
    let data = await response.json();
    if (data.data.orders.length > 0) {
        return true
    } else {
        return false
    }

}

export async function updateWhilelist(order_id, Userid, id_type, ApiKey, Blogapikey) {
    const isvalid = await checkorder(order_id, Blogapikey)
    if (!isvalid) {
        return { status: '400', msg: '订单不存在或未完成支付' }
    }
    let response = await fetch(`https://api.lorgstudio.icu/api/whilelist/add`, {
        method: "POST",
        headers: {
            "Authorization": "Bearer " + ApiKey,
            "Content-Type": "application/json",
        },
        body: JSON.stringify({
            product_id: order_id,
            userid: Userid,
            userid_type: id_type,
        })
    });
    let data = await response.json();
    //console.log(data);
    return data
}