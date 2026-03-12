# Personal Portfolio Deployment using AWS S3 and Route 53

## Indroduction

This project is about deploying a personal portfolio website using AWS services. The website is hosted on Amazon S3, which is used to store and serve the static files of the website such as HTML, CSS, JavaScript, and images.

In this project, Amazon Route 53 is used to connect a custom domain name to the website hosted on the S3 bucket. This allows users to access the portfolio using an easy-to-remember domain name instead of a long S3 link.

The main aim of this project is to learn how to host a static website on the cloud in a simple, reliable, and low-cost way. It also shows how AWS services can be used together to make a website available on the internet without using a traditional server.



### Overview of the Project

* Developed a personal portfolio website using HTML, CSS, and JavaScript.

* Uploaded and stored the website files on Amazon S3.

* Enabled static website hosting in the S3 bucket to make the website accessible on the internet.

* Configured proper bucket permissions and settings to allow public access to the website files.

* Used Amazon Route 53 for DNS management.

* Linked a custom domain name to the S3 website endpoint using Route 53 records.

* Tested the website to ensure it is accessible through the custom domain.


### Tools & Technologies Used

* HTML – Used to create the structure of the portfolio website.

* CSS – Used to design and style the website.

* JavaScript – Used to add basic interactivity to the website.

* Amazon S3 – Used to store and host the static website files.

* Amazon Route 53 – Used for DNS management and domain mapping.

* AWS Management Console – Used to configure and manage AWS services.

### Architecture

<p><img src="image/arc portfolio.png" alt="Instance"></p>


### Implementation Steps

Step 1: Create the Website

* Develop a personal portfolio website using HTML, CSS, and JavaScript.

* Organize files in a project folder, e.g., index.html, style.css, script.js, and assets/ for images and icons.


Step 2: Create S3 Bucket 

* Make a new bucket in Amazon S3 with a unique name(sayali.portfolio).

<p><img src="image/s3.png" alt="Instance"></p>


Step 3: Upload Files 

* Upload index.html, style.css, script.js, and assets/.

Step 4: Enable Static Hosting 

* Turn on static website hosting in the bucket and set index.html as the index document.

Step 5: Set Permissions 

* Update the bucket policy to allow public read access.

Example Bucket Policy:


<p><img src="image/policy ss.png" alt="Instance"></p>


Step 6: Register Domain 

* Use Route 53 to get a domain or use an existing one.

Step 7: Configure DNS with Route 53 

* Set up a Hosted Zone – Create a hosted zone in Route 53 for your domain, e.g., sayali.cloud.

* Add an A Record – Create a new A record for the domain.

* Enable Alias – Turn on the alias option for the record.

* Link to S3 – Point the A record to your S3 static website endpoint so the domain directs traffic to your hosted website.
Step 8: Test Website 

<p><img src="image/route 53.png" alt="Instance"></p>

Step 8: Test

Open your domain in a browser to check the website.

<p><img src="image/Test.png" alt="Instance"></p>

### Live Websites

* S3= http://sayali.portfolio.s3-website-us-east-1.amazonaws.com

* Route 53= http://sayali.portfolio


### Conclusion

In this project, I created a personal portfolio website using HTML, CSS, and JavaScript. The website was hosted on Amazon S3 and made accessible to the public through a custom domain using Route 53.

This project helped me learn how to deploy a static website on the cloud, manage DNS settings, and make a website available online without using a traditional server. It also demonstrates a cost-effective and reliable way to showcase my work online.
















