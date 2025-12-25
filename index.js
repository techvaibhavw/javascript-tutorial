// const endPoint = 'https://jsonplaceholder.typicode.com/posts';

// const list = document.getElementById('list');

// const getPosts = async () => {
//     let responseData = [];
//     try {
//         const response = await fetch(endPoint);
//         const data = await response.json();
//         responseData = data;
//     } catch (err) {
//         console.log(err, 'Something went wrong')
//         responseData = 'error';
//     }

//     return responseData;
// }

// const btn = document.getElementById('clickMe');

// btn.addEventListener('click', async () => {
//     const posts = await getPosts();
//     console.log(posts);
//     posts.forEach((post) => {
//         const divElement = document.createElement('div');
//         const titleSpan = document.createElement('span');
//         titleSpan.className = 'title';
//         const bodySpan = document.createElement('span');
//         bodySpan.className = 'body';
//         titleSpan.innerHTML = post.title;
//         bodySpan.innerHTML = post.body;
//         divElement.appendChild(titleSpan);
//         divElement.appendChild(bodySpan);
//         list.appendChild(divElement);
//     })
// })


// call , apply and bind !!

// const person1 = {
//     name: 'sachi',
//     age: 37,
//     greet: function(x,y)  {
//         console.log(`Hi ${this.name}, my age is ${this.age}`, x + y)
//     }
// }

// const person2 = {
//     name: 'diggi',
//     age: 25,
// }

// const binded = person1.greet.bind(person2, 10,20); // if we need to store the function

// binded();

// const person = {
//     age: 15,
//     personNormal: function() {
//         console.log(this.age, 'normal object function');
//     }
    
// }

// function normal() {
//     console.log(this.age, 'normal function');
// }


// const arrow = () => {
//     console.log(this.age, 'normal function');
// }

// normal.call(person);

// Difference b/w normal and arrow function with call and this

// const person1 = {
//     sex: 'female',
//     hello: function() {
//         console.log(this.sex);
//     }
// }

// const person2 = {
//     sex: 'male',
//     hello: () => {
//         console.log(this.sex);
//     }
// }

// person1.hello.call(person2);
// person2.hello.call(person1)