import fs from 'fs';
import {parse} from 'csv-parse/sync'
import { tr } from '@faker-js/faker';

export class DataProvider
{
    static getTestDataFromJson(filePath:string):any
    {
        const data=JSON.parse(fs.readFileSync(filePath,'utf-8'));
        return data
    }

    static getTestDataFromCsv(filepath:string)
    {
        const data=parse(fs.readFileSync(filepath),{columns:true,skip_empty_lines:true})
        return data;
    }
}