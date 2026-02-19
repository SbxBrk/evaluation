
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const t0 = this.Float16Array;

const v3 = new t0(11);

function f4() {

    return 1542698282;

}

v3.toString = f4;

v3[5] = v3;

function f7() {

    return f4;

}

function f8(a9) {

    const v15 = new ArrayBuffer(1024, { maxByteLength: 268435441 });

    const v16 = new Uint8ClampedArray(v15);

    return v16;

}

Object.defineProperty(f7, Symbol.species, { enumerable: true, value: f8 });

v3.constructor = f7;

v3.slice();