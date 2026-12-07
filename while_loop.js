a [5, 4, 3, 2, 1]

let start =0;
let end =4;

while (start < end){
    temp = a[end]
    a[end] = a[start]
    a[start] = a[end]
    start = start + 1;
    end = end - 1

}
console.log(a);