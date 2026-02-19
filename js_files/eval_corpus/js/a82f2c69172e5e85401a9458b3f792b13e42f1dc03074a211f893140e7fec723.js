
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Uint8ClampedArray(11);

const t1 = this.Float16Array;

const v6 = new t1(11);

const v7 = v6.fill(36519022);

function f8() {

    return this;

}

function f9(a10) {

    return v3;

}

Object.defineProperty(f8, Symbol.species, { enumerable: true, value: f9 });

v6.constructor = f8;

v6.slice(v7, 11);