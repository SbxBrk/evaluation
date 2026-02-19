
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = /(\2)(\1)+/mdsiy;

function f3(a4, a5, a6) {

    try { a6.replace(v1, Int8Array); } catch (e) {}

    return Int8Array;

}

("function").replace(v1, f3);