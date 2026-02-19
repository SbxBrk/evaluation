
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = /(?:a?)+/mdgi;

function F2(a4, a5, a6, a7) {

    if (!new.target) { throw 'must be called with new'; }

    a5.e = a5;

}

new F2(9, v1);

function f10(a11, a12, a13) {

    return F2;

}

const v14 = f10.name;

try { v14.replace(v1, Uint8Array); } catch (e) {}