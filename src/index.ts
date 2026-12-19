import { Context, Schema } from 'koishi'
import { updateWhilelist } from './main.js'
import { transfer } from './transfer.js'
import { getapikey } from './getapikey.js'

export const name = 'lorg-payorder-check'

export interface Config {
  Blogapikey: string,
  ApiKey: string,
}

export const Config: Schema = Schema.intersect([
  Schema.object({
    Blogapikey: Schema.string().description('LorgPayorder API Key'),
    ApiKey: Schema.string().description('LorgWhilelist API Key'),
  })
])

export function apply(ctx: Context, config: Config) {
  ctx.command('getwhilelist <order_id> <Universe ID> <id_type> 获取订单白名单', '获取订单白名单') //{ authority: config.ApiKey }
    .action(async ({ session }, order_id, Universe_ID, id_type) => {
      const data = await updateWhilelist(order_id, Universe_ID, id_type, config.ApiKey, config.Blogapikey)
      if (data.status === '200') {
        session.send('获取成功')
      } else {
        session.send(data.message)
      }
    }
  )
  ctx.command('transfer <order_id> <Universe ID> <id_type> <newid> <newid_type> 转移订单白名单', '转移订单白名单') //{ authority: config.ApiKey }
    .action(async ({ session }, order_id, Universe_ID, id_type, newid, newid_type) => {
      const data = await transfer(order_id, Universe_ID, id_type, newid, newid_type, config.ApiKey)
      if (data.status === '200') {
        session.send('转移成功')
      } else {
        session.send(data.message)
      }
    }
  )
  ctx.command('getapikey <Universe ID> 获取API Key', '获取API Key') //{ authority: config.ApiKey }
    .action(async ({ session }, Universe_ID) => {
      const data = await getapikey(Universe_ID, config.ApiKey)
      if (data.status === '200') {
        session.send('获取成功,API Key:' + data.data.api_key)
      } else {
        session.send(data.message)
      }
    }
  )
}
