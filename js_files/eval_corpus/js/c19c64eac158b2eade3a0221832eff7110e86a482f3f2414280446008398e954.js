
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}

function f2(a3, a4) {

    return "1073741823";

}

C1.toString = f2;

function f6() {

    return C1;

}

function f7(a8) {

    return a8;

}

Object.defineProperty(Int16Array, 1, { configurable: true, get: f6, set: f7 });

const t13 = constructor(f7, f6, f7, "1073741823", constructor).Float16Array;

const v12 = new t13(Int16Array);

v12.toSorted();