
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const t0 = constructor().Float16Array;

const v5 = new t0(1024);

v5[466] = v5;

function f6() {

    return v5;

}

f6[Symbol.species] = f6;

v5.constructor = f6;

v5.slice();