import { test, expect } from '@playwright/test';
import { RequestHandelers } from '../utils/request-handlers';

test('first test', async({request})=> {

    const api = new RequestHandelers();
    api
        .url('https://conduit-api.bondaracademy.com/api')
        .path('/articles')
        .params({limit:10, offset:0})
        .headers({authorization: 'token'})
        .body({data: { user: { "email": "dilliz@gmail.com", "password": "Dilli@531" } }})




});