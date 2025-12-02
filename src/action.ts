import { createServerFn } from '@tanstack/react-start'
import * as undici from 'undici';
import * as fs from 'node:fs';

export const doFetch = createServerFn({ method: 'GET' }).handler(async () => {
    const data = new undici.FormData();
    data.append(
        'document',
        await fs.openAsBlob('./package.json'),
        'package.json'
    );


    const response = await undici.request('http://localhost:3000', {
        body: data,
        method: 'POST',
    });

    console.log(response.statusCode, await response.body.text());

})
