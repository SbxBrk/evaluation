
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = 4 >>> 4;

const v4 = constructor().Float16Array;

const v9 = new ArrayBuffer(1024, { maxByteLength: 268435441 });

const v10 = new v4(v9);

v10.fill();

function f12() {

    return v10;

}

const v13 = new v4();

function f15() {

    return v4;

}

Object.defineProperty(f15, Symbol.species, { enumerable: true, value: f12 });

Object.defineProperty(v13, "constructor", { enumerable: true, value: f15 });

v13.slice().includes(v1);