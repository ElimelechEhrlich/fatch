

const getPosts = async () => {
    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/posts")
        const data = await response.json()       
        return data
    } catch (error) {
        console.error(error);            
    }
}

// const data = await getPosts()
// console.log(data)
// const a = await getPosts()
// a[-1]['userId'] -= 1

const topAuthors = (posts) => {
    posts[6]['userId'] = 9
    posts[7]['userId'] = 9
    posts[8]['userId'] = 9
    posts[9]['userId'] = 9
    const count_by_userId = []
    posts.forEach(post => {
        const outher = count_by_userId.find(outher => outher.id == post.userId)
        if (outher) {
            outher.count ++
        } else if (!outher) {
            count_by_userId.push({id: post.userId, count: 1})
        }
    });
    console.log(count_by_userId);
    return count_by_userId.sort((a, b) => a.count + b.count)
}

const arr = [9,4,6,10]
const arr1 = [{count:9},{count:4},{count:6},{count:10}]
arr.sort((a, b) => a.count + b.count)
console.log(arr.toSorted((a, b) => a + b))
console.log(arr1.toSorted((a, b) => a.count + b.count))

console.log(topAuthors(await getPosts()))



// fetch("https://catfact.ninja/fact", {
//     method: "POST",
//     headers: {
//         "Content-Type": "aplication/json"
//     },
//     body: JSON.stringify({
//         name: "", 
//         role: ""
//     })
// })

// const a = Promise.all()
// const b = Promise.any()
// const c = Promise.race()