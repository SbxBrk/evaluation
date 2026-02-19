
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint8ClampedArray(11);

const t1 = this.Float16Array;

const v5 = new t1(11);

function f6() {

    return 64;

}

v5[Symbol.toPrimitive] = f6;

v5[5] = v5;

function f10() {

    return f10;

}

function f11(a12) {

    return v2;

}

Object.defineProperty(f10, Symbol.species, { enumerable: true, value: f11 });

v5.constructor = f10;

v5.slice();