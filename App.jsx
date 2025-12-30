import React from 'react';
import Card from './Card'



const App = () => {

  const jobOpenings = [
    {
      brandLogo: "https://pngimg.com/uploads/meta/meta_PNG12.png",
      companyName: "Meta",
      datePosted: "5 days ago",
      post: "Frontend Engineer",
      tag1: "Full Time",
      tag2: "Junior Level",
      pay: "$65/hour",
      location: "Menlo Park, USA"
    },
    {
      brandLogo: "https://static.vecteezy.com/system/resources/previews/014/018/561/non_2x/amazon-logo-on-transparent-background-free-vector.jpg",
      companyName: "Amazon",
      datePosted: "2 weeks ago",
      post: "Backend Developer",
      tag1: "Full Time",
      tag2: "Mid Level",
      pay: "$70/hour",
      location: "Hyderabad, India"
    },
    {
      brandLogo: "https://substackcdn.com/image/fetch/$s_!G1lk!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F8ed3d547-94ff-48e1-9f20-8c14a7030a02_2000x2000.jpeg",
      companyName: "Apple",
      datePosted: "3 weeks ago",
      post: "iOS Developer",
      tag1: "Part Time",
      tag2: "Senior Level",
      pay: "$90/hour",
      location: "Cupertino, USA"
    },
    {
      brandLogo: "https://images.ctfassets.net/4cd45et68cgf/Rx83JoRDMkYNlMC9MKzcB/2b14d5a59fc3937afd3f03191e19502d/Netflix-Symbol.png?w=700&h=456",
      companyName: "Netflix",
      datePosted: "10 days ago",
      post: "Machine Learning Engineer",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: "$110/hour",
      location: "Los Gatos, USA"
    },
    {
      brandLogo: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c1/Google_%22G%22_logo.svg/1200px-Google_%22G%22_logo.svg.png",
      companyName: "Google",
      datePosted: "1 week ago",
      post: "Cloud Solutions Architect",
      tag1: "Full Time",
      tag2: "Mid Level",
      pay: "$85/hour",
      location: "Bangalore, India"
    },
    {
      brandLogo: "https://download.logo.wine/logo/Microsoft_Store/Microsoft_Store-Logo.wine.png",
      companyName: "Microsoft",
      datePosted: "4 weeks ago",
      post: "Data Scientist",
      tag1: "Full Time",
      tag2: "Junior Level",
      pay: "$75/hour",
      location: "Redmond, USA"
    },
    {
      brandLogo: "https://blog.logomaster.ai/hs-fs/hubfs/ibm-logo-1967.jpg?width=672&height=454&name=ibm-logo-1967.jpg",
      companyName: "IBM",
      datePosted: "2 days ago",
      post: "AI Research Engineer",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: "$95/hour",
      location: "New York, USA"
    },
    {
      brandLogo: "https://www.pngplay.com/wp-content/uploads/13/Tesla-Logo-PNG-HD-Quality.png",
      companyName: "Tesla",
      datePosted: "6 days ago",
      post: "Software Engineer",
      tag1: "Full Time",
      tag2: "Mid Level",
      pay: "$80/hour",
      location: "Austin, USA"
    },
    {
      brandLogo: "https://www.nvidia.com/content/dam/en-zz/Solutions/about-nvidia/logo-and-brand/nvidia-og-image-white-bg-1200x630.jpg",
      companyName: "NVIDIA",
      datePosted: "3 weeks ago",
      post: "GPU Programmer",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: "$120/hour",
      location: "Santa Clara, USA"
    },
    {
      brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQnOVjTWaheo4E99cgYZ6y14tpsgHlm0VN8Hw&s",
      companyName: "Oracle",
      datePosted: "8 days ago",
      post: "Database Administrator",
      tag1: "Full Time",
      tag2: "Mid Level",
      pay: "$70/hour",
      location: "Mumbai, India"
    },
      {
    brandLogo: "data:image/png;base64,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",
    companyName: "Adobe",
    datePosted: "4 days ago",
    post: "UI/UX Designer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$78/hour",
    location: "San Jose, USA"
  },
  {
    brandLogo: "data:image/png;base64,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",
    companyName: "Salesforce",
    datePosted: "1 week ago",
    post: "CRM Developer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$68/hour",
    location: "Pune, India"
  },
  {
    brandLogo: "data:image/png;base64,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",
    companyName: "Spotify",
    datePosted: "12 days ago",
    post: "Frontend Developer",
    tag1: "Part Time",
    tag2: "Mid Level",
    pay: "$72/hour",
    location: "Stockholm, Sweden"
  },
  {
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRAE_p9xI08KkjVwhvtd02CICQ_uWDh0USORQ&s",
    companyName: "Shopify",
    datePosted: "3 weeks ago",
    post: "React Developer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$95/hour",
    location: "Remote"
  },
  {
    brandLogo: "https://static.vecteezy.com/system/resources/previews/020/190/476/non_2x/infosys-logo-infosys-icon-free-free-vector.jpg",
    companyName: "Infosys",
    datePosted: "5 days ago",
    post: "System Engineer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$45/hour",
    location: "Chennai, India"
  }
  ];


  return (
    <div className='parent'>
      {jobOpenings.map(function (elem, idx) {
        return <div key={idx}>
          <Card company={elem.companyName} datePosted={elem.datePosted} post={elem.post} tag1={elem.tag1} brandLogo={elem.brandLogo} pay={elem.pay} tag2={elem.tag2} />
        </div>
      })}
    </div>
  )
}

export default App