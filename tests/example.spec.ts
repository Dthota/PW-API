import { test, expect } from '@playwright/test';
import { get, request } from 'node:http';

//API test case
test('Get test Tags', async ({ request }) => {

  const getResponce = await request.get('https://conduit-api.bondaracademy.com/api/tags');
  const responceJson = await getResponce.json();
  expect(getResponce.status()).toEqual(200);
  expect(responceJson.tags[0]).toEqual('Test');
  expect(responceJson.tags.length).toBeLessThanOrEqual(10);
  console.log(responceJson.tags.length);
  console.log(getResponce.status());


});

test('Get test Articles', async ({ request }) => {

  const getArticleResponce = await request.get('https://conduit-api.bondaracademy.com/api/articles?limit=2&offset=0');
  const articleResponceJson = await getArticleResponce.json();
  expect(getArticleResponce.status()).toEqual(200);
  expect(articleResponceJson.articles.length).toEqual(2);
  expect(articleResponceJson.articlesCount).toEqual(10);
});

test('Create Article and Delete Article', async ({request}) => {

const tokenResponce = await request.post('https://conduit-api.bondaracademy.com/api/users/login', {
  data: { user: { "email": "dilliz@gmail.com", "password": "Dilli@531" } }
});

const tokenResponceJson = await tokenResponce.json();
const token = 'Token ' + tokenResponceJson.user.token;
    //console.log(token);

  const newArticleResponce = await request.post('https://conduit-api.bondaracademy.com/api/articles/', {
    data: {
      "article": {
        "title": "5k",
        "description": "5",
        "body": "5",
        "tagList": [
          "5"
        ]
      }
    },
    headers:{
      authorization: token
    }
  });

  const newArticleResponceJson = await newArticleResponce.json();
  //console.log(newArticleResponceJson);
  expect(newArticleResponce.status()).toEqual(201);
  expect(newArticleResponceJson.article.title).toEqual('5k');
  const slungID = newArticleResponceJson.article.slug;

  const getArticleResponce = await request.get('https://conduit-api.bondaracademy.com/api/articles?limit=2&offset=0',{
  headers:{
    authorization: token
  }});

  const articleResponceJson = await getArticleResponce.json();
  expect(getArticleResponce.status()).toEqual(200);
  expect(articleResponceJson.articles[0].title).toEqual('5k');


  const deleteArticleResponce = await request.delete(`https://conduit-api.bondaracademy.com/api/articles/${slungID}`,{
    headers:{
      authorization: token
    }});

    expect(deleteArticleResponce.status()).toEqual(204);  


  });


test('Create Update and Delete Article', async ({request}) => {

  const tokenResponce = await request.post('https://conduit-api.bondaracademy.com/api/users/login', {
    data: { user: { "email": "dilliz@gmail.com", "password": "Dilli@531" } }
  });

  const tokenResponceJson = await tokenResponce.json();
  const token = 'Token ' + tokenResponceJson.user.token;

  const newArticleResponce = await request.post('https://conduit-api.bondaracademy.com/api/articles/', {
    data: {
      "article": {
        "title": "test new1",
        "description": "new",
        "body": "new",
        "tagList": [
          "new"
        ]
      }
    },
    headers:{
      authorization: token
    }
  });

  const newArticleResponceJson = await newArticleResponce.json();
  //console.log(newArticleResponceJson);
  expect(newArticleResponce.status()).toEqual(201);
  expect(newArticleResponceJson.article.title).toEqual('test new1');
  const slungID = newArticleResponceJson.article.slug;

  const updateArticleResponce = await request.put(`https://conduit-api.bondaracademy.com/api/articles/${slungID}`,{
    data: {
      "article": {
        "title": "test new modified1",
        "description": "new",
        "body": "new",
        "tagList": [
          "new"
        ]
      }
    },
    headers:{
      authorization: token
    }
  });
  const updateArticleResponceJson = await updateArticleResponce.json();
  expect(updateArticleResponce.status()).toEqual(200);
  expect(updateArticleResponceJson.article.title).toEqual('test new modified1');
  const newSlungID = updateArticleResponceJson.article.slug;

  const getArticleResponce = await request.get('https://conduit-api.bondaracademy.com/api/articles?limit=2&offset=0',{
  headers:{
    authorization: token
  }});

  const articleResponceJson = await getArticleResponce.json();
  expect(getArticleResponce.status()).toEqual(200);
  expect(articleResponceJson.articles[0].title).toEqual('test new modified1');


  const deleteArticleResponce = await request.delete(`https://conduit-api.bondaracademy.com/api/articles/${newSlungID}`,{
    headers:{
      authorization: token
    }});

    expect(deleteArticleResponce.status()).toEqual(204);  


  });



// test('has title', async ({ page }) => {
//   await page.goto('https://google.co.in/');

//   // Expect a title "to contain" a substring.
//   console.log(await page.title());
//   await expect(page).toHaveTitle(/Google/);
// });

