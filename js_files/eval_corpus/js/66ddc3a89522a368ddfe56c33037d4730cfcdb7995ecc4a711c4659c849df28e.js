
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const t0 = constructor().Float16Array;

const v6 = new t0(1024);

function f7() {

    return -3;

}

v6[Symbol.toPrimitive] = f7;

v6[466] = v6;

function f9() {

    return v6;

}

f9[Symbol.species] = f9;

v6.constructor = f9;

v6.slice();