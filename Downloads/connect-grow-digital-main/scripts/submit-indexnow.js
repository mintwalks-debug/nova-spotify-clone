import https from 'https';

const host = 'orbyza.com';
const key = '45252B54D7A57E3D6525DB4F105EABC';
const keyLocation = `https://${host}/${key}.txt`;

// List of URLs to submit (Essential pages + City pages + Blog posts)
// In a real scenario, we could parse the sitemap.xml, but for this script we'll fetch them or hardcode the main ones to start.
// For now, let's submit the key pages and a few examples.
const urlList = [
    `https://${host}/`,
    `https://${host}/about`,
    `https://${host}/services`,
    `https://${host}/services/on-page-seo`,
    `https://${host}/services/off-page-seo`,
    `https://${host}/services/social-media`,
    `https://${host}/services/content-marketing`,
    `https://${host}/services/ppc-advertising`,
    `https://${host}/case-studies`,
    `https://${host}/blog`,
    `https://${host}/contact`,
    `https://${host}/digital-marketing-services-jaipur`,
    `https://${host}/digital-marketing-services-delhi`,
    `https://${host}/digital-marketing-services-bangalore`,
    `https://${host}/seo-services-jaipur`,
    `https://${host}/seo-services-delhi`,
    `https://${host}/seo-services-bangalore`
];

const data = JSON.stringify({
    host,
    key,
    keyLocation,
    urlList
});

const options = {
    hostname: 'api.indexnow.org',
    port: 443,
    path: '/indexnow',
    method: 'POST',
    headers: {
        'Content-Type': 'application/json; charset=utf-8',
        'Content-Length': data.length
    }
};

const req = https.request(options, (res) => {
    console.log(`StatusCode: ${res.statusCode}`);

    res.on('data', (d) => {
        process.stdout.write(d);
    });
});

req.on('error', (error) => {
    console.error(error);
});

req.write(data);
req.end();

console.log(`Submitting ${urlList.length} URLs to IndexNow...`);
