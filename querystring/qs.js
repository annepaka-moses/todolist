const http = require('http')
const url = require('url')
const querystring = require('querystring')
const server = http.createServer((req,res)=>{
    const parsedUrl = url.parse(req.url);
    const pathname = parsedUrl.pathname;
    if (pathname=="/submit-form" && req.method==="GET"){
        const queryData = querystring.parse(parsedUrl.query);
        res.writeHead (200{'content-type':'text/html'});
        let responseHtml = '<h1> form data received: </h1>';
        if(Object.keys(queryData).length>0){
            responseHtml += '<ul>';
            for (const key in queryData){
                responseHtml +='<li><strong>${keys}:</strong> $queryData[key]}</li>';

            }
            responseHtml +='</ul>';

        }else{
            responseHtml +='<p>no data is submitted in the querystring</p>';

        }
        res.end(responseHtml);

    }
    else if(pathname==='/'){
        res.writeHead(200,{
            'Content-type' : 'text/html'});
        res.end('
            <!DOCTYPE html>
            <html>
                <head>
                    <title>0
                        simple form 
                    </title>
                </head>
                <body>
                    <h1>
                        submit data via GET
                    </h1>
                    <form action="/submit-form" method ="GET">
                        <label for="name">Name: </label>
                        <br>
                        <input type="text" id="name" name="userName">
                        <br>
                        <label for="email">email: </label><br>
                        <input type="email" id="email" name="userEmail">
                        <input type="submit" value ="Submit">
                    
                    </form>
                </body>
            </html>
            ');
    } 
};