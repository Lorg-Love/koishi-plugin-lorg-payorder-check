import { Context, Schema } from 'koishi';
export declare const name = "lorg-payorder-check";
export interface Config {
    Blogapikey: string;
    ApiKey: string;
}
export declare const Config: Schema;
export declare function apply(ctx: Context, config: Config): void;
