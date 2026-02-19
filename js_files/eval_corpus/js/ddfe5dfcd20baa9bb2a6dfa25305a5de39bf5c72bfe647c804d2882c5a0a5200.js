
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint8ClampedArray(11);

const t1 = this.Float16Array;

const v5 = new t1(11);

function f6() {

    return 11;

}

function f7(a8) {

    return v2;

}

Object.defineProperty(f6, Symbol.species, { enumerable: true, value: f7 });

v5.constructor = f6;

v5.slice();