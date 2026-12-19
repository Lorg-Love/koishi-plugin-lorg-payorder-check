var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
var __export = (target, all) => {
  for (var name2 in all)
    __defProp(target, name2, { get: all[name2], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/index.ts
var src_exports = {};
__export(src_exports, {
  Config: () => Config,
  apply: () => apply,
  name: () => name
});
module.exports = __toCommonJS(src_exports);
var import_koishi = require("koishi");

// src/main.js
async function checkorder(order_id, Blogapikey) {
  let response = await fetch(`https://blog.lorgstudio.icu/wp-json/zibll-order-api/v1/orders?order_num=${order_id}&status=1`, {
    method: "GET",
    headers: {
      "X-API-Key": Blogapikey,
      "Content-Type": "application/json"
    }
  });
  let data = await response.json();
  if (data.data.orders.length > 0) {
    return true;
  } else {
    return false;
  }
}
__name(checkorder, "checkorder");
async function updateWhilelist(order_id, Userid, id_type, ApiKey, Blogapikey) {
  const isvalid = await checkorder(order_id, Blogapikey);
  if (!isvalid) {
    return { status: "400", msg: "订单不存在或未完成支付" };
  }
  let response = await fetch(`https://api.lorgstudio.icu/api/whilelist/add`, {
    method: "POST",
    headers: {
      "Authorization": "Bearer " + ApiKey,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      product_id: order_id,
      userid: Userid,
      userid_type: id_type
    })
  });
  let data = await response.json();
  return data;
}
__name(updateWhilelist, "updateWhilelist");

// src/transfer.js
async function transfer(order_id, Userid, id_type, newid, newid_type, ApiKey) {
  let response = await fetch(`https://api.lorgstudio.icu/api/whilelist/transfer`, {
    method: "PATCH",
    headers: {
      "Authorization": "Bearer " + ApiKey,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      product_id: order_id,
      sender: { "userid": Userid, "userid_type": id_type },
      recipient: { "userid": newid, "userid_type": newid_type }
    })
  });
  let data = await response.json();
  return data;
}
__name(transfer, "transfer");

// src/getapikey.js
async function getapikey(Userid, ApiKey) {
  let response = await fetch(`https://api.lorgstudio.icu/api/apikey/add`, {
    method: "POST",
    headers: {
      "Authorization": "Bearer " + ApiKey,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ "name": Userid, "level": 1 })
  });
  let data = await response.json();
  return data;
}
__name(getapikey, "getapikey");

// src/index.ts
var name = "lorg-payorder-check";
var Config = import_koishi.Schema.intersect([
  import_koishi.Schema.object({
    Blogapikey: import_koishi.Schema.string().description("LorgPayorder API Key"),
    ApiKey: import_koishi.Schema.string().description("LorgWhilelist API Key")
  })
]);
function apply(ctx, config) {
  ctx.command("getwhilelist <order_id> <Universe ID> <id_type> 获取订单白名单", "获取订单白名单").action(
    async ({ session }, order_id, Universe_ID, id_type) => {
      const data = await updateWhilelist(order_id, Universe_ID, id_type, config.ApiKey, config.Blogapikey);
      if (data.status === "200") {
        session.send("获取成功");
      } else {
        session.send(data.message);
      }
    }
  );
  ctx.command("transfer <order_id> <Universe ID> <id_type> <newid> <newid_type> 转移订单白名单", "转移订单白名单").action(
    async ({ session }, order_id, Universe_ID, id_type, newid, newid_type) => {
      const data = await transfer(order_id, Universe_ID, id_type, newid, newid_type, config.ApiKey);
      if (data.status === "200") {
        session.send("转移成功");
      } else {
        session.send(data.message);
      }
    }
  );
  ctx.command("getapikey <Universe ID> 获取API Key", "获取API Key").action(
    async ({ session }, Universe_ID) => {
      const data = await getapikey(Universe_ID, config.ApiKey);
      if (data.status === "200") {
        session.send("获取成功,API Key:" + data.data.api_key);
      } else {
        session.send(data.message);
      }
    }
  );
}
__name(apply, "apply");
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  Config,
  apply,
  name
});
