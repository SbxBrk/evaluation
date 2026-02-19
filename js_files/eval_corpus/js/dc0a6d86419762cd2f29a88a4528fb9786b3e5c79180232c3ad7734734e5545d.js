
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const t0 = this.Float16Array;

const v3 = new t0(11);

function f4() {

    return 64;

}

v3[Symbol.toPrimitive] = f4;

v3[5] = v3;

function f8() {

    return f8;

}

function f9(a10) {

    const v16 = new ArrayBuffer(1024, { maxByteLength: 268435441 });

    const v17 = new Uint8ClampedArray(v16);

    return v17;

}

Object.defineProperty(f8, Symbol.species, { enumerable: true, value: f9 });

v3.constructor = f8;

v3.slice();