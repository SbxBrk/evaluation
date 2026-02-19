
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f3(a4) {

    return -251;

}

Float64Array.toString = f3;

class C5 {

}

function f6() {

    return 512;

}

C5.toString = f6;

Object.defineProperty(Int16Array, 2, { writable: true, configurable: true, value: Float64Array });

function f8() {

    return C5;

}

function f9(a10) {

    return a10;

}

Object.defineProperty(Int16Array, 1, { configurable: true, get: f8, set: f9 });

const t18 = constructor(Int16Array, -251, constructor, C5, constructor).Float16Array;

const v14 = new t18(Int16Array);

v14.toSorted();