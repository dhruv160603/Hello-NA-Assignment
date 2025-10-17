let b1 = document.querySelector("#b1");
let b2 = document.querySelector("#b2");
let role = document.querySelector("#role");
let admin = document.querySelector("#admin");
let user = document.querySelector("#user");



//admin
if (!localStorage.getItem("singers")) {
    localStorage.setItem("singers", "[]");
}

b1.addEventListener("click", ()=>{
    console.log("button admin clicked");
    role.style.display = "None";
    admin.style.display = "block";
})


let singer_add = document.querySelector("#addSinger");

singer_add.addEventListener("click", ()=>{
    let inp = document.querySelector("#admin input");
    let list = document.querySelector("#admin ul")
    let singer_name = inp.value.trim();

    if (singer_name != ""){
        let singer = document.createElement("li");
        singer.innerText = singer_name;
    
        let div = document.createElement("div");
        div.id = "songBox";

        let song_input = document.createElement("input");
        song_input.placeholder = "Enter Name of Song";
        song_input.style.marginRight = "20px";

        let add_song_btn = document.createElement("button");
        add_song_btn.innerText = "Add Song";

        let song_list = document.createElement("ol");
        div.append(song_input, add_song_btn, song_list);
        

        inp.value = "";

        list.append(singer,div,document.createElement("br"));
        
        console.log("added singer");

        let obj = {
            name: singer_name,
            songs: []
        }
        
        let singers = JSON.parse(localStorage.getItem("singers"));
        console.log(singers.length);
        console.log("singers are ", singers);
        let singer_id = singers.length;
        singers.push(obj);
        localStorage.setItem("singers",JSON.stringify(singers));
        console.log(singers);


        add_song_btn.addEventListener("click", (event) => adding_song(event, singer_id));

    }

});

function adding_song(event, singer_id){
    let par = event.target.parentElement;
    let song_list = par.children[2];
    let song_input = par.children[0];
    let song = document.createElement("li");
    let song_name = song_input.value.trim();


    if (song_name != ""){
        song.innerText = song_name;
        song_input.value = "";
        song_list.append(song);
        
        console.log("added song");

        singers = JSON.parse(localStorage.getItem("singers"));

        let curr_singer = singers[singer_id];
        curr_singer.songs.push(song_name);

        console.log(curr_singer);
        localStorage.setItem("singers",JSON.stringify(singers));

    }
}


//user
b2.addEventListener("click", ()=>{
    console.log("button user clicked");
    role.style.display = "None";
    user.style.display = "block";

    let singers = JSON.parse(localStorage.getItem("singers"));
    
    let list = document.createElement("ul");
    for(let singer of singers){
        let li = document.createElement("li");

        li.innerText = singer.name;

        let song_list = document.createElement("ol");
        let div = document.createElement("div");
        div.innerText = "Songs are:"; 

        for(song of singer.songs){
            let s = document.createElement("li");
            s.innerText = song
            song_list.append(s);
            console.log(song);
        }

        if (song_list.children.length!=0){
            list.append(li, div, song_list, document.createElement("br"));
        }
        else{
            list.append(li, document.createElement("br"));
        }
    }

    user.append(list);
    
})