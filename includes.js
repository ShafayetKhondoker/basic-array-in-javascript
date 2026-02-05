const friends = ['Alice', 'Bob', 'Charlie', 'David', 'Eve'];

console.log(friends.includes('charlie')); // false
console.log(friends.includes('Charlie')); // true


if (friends.includes('Eve')) {
    console.log('party time');
}
else{
    console.log('stay home');
}

console.log(friends.indexOf('David')); // 3
console.log(friends.indexOf('Eve'));