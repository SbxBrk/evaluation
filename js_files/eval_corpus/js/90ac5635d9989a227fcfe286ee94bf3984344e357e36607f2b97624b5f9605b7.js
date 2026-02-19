
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = "c" == "c";

function f4() {

    return v1;

}

function f5(a6) {

    return a6;

}

Object.defineProperty(Int16Array, 0, { enumerable: true, get: f4, set: f5 });

const t8 = constructor(Int16Array, Int8Array, "c", "c").Float16Array;

const v10 = new t8(Int16Array);

new Int8Array(v10);