// //catch local storage

// const catchLocal=()=>{
//     const demobooks= localStorage.getItem('wish');
//     return demobooks? JSON.parse(demobooks) : []
    
// }

// //add to local
// const addToLocal=(id)=>{
//     const previous= catchLocal();
//     const neww=previous.push(id);
//     localStorage.setItem('wish', JSON.stringify(neww));

// }

// export {
//     addToLocal as addkor
// }

const catchLocal = () => {
    const stored = localStorage.getItem('wish');
    return stored ? JSON.parse(stored) : [];
};

const addToLocal = (id) => {
    const previous = catchLocal();
    if (previous.includes(id)) {
        alert("You added this")
    }
    else{
    previous.push(id);
    localStorage.setItem('wish', JSON.stringify(previous));
    }
};

const removeLocal=(id)=>{
    const previous = catchLocal();
    const removed= previous.filter(p=> p!== id);
    localStorage.setItem('wish', JSON.stringify(removed));
}

export {
    addToLocal as addkor,
    catchLocal as dhor,
    removeLocal as bairkor
};