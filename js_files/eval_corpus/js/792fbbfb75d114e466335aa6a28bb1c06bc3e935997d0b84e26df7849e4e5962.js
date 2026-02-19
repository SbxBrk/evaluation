
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {

    const v2 = `

        /\u{12345}\u{23456}/dvi;

    `;

    return v2;

}

Float32Array[Symbol.toPrimitive] = f1;

const v6 = /(\2)(\1)+/ug;

function f8(a9, a10, a11) {

    return a10;

}

("function").anchor(Float32Array).replace(v6, f8);