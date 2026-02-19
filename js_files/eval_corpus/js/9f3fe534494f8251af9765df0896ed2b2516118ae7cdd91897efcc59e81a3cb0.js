
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Float32Array(2344);

const v3 = /(\2)(\1)+/ug;

function f5(a6, a7, a8) {

    return a7;

}

("function").anchor(v2).replace(v3, f5);