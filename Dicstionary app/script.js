// alert("Hello")
async function dicti(){

    // alert("Hello")
   let word = document.getElementById("word").value;
   let url = `https://api.dictionaryapi.dev/api/v2/entries/en/${word}`
   let res = await fetch(url);
   let data = await res.json();
   console.log(data);
   document.getElementById('def').innerHTML= data[0].meanings[0].definitions[0].definition;
}