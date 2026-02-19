
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint32Array(89);

function f3(a4) {

    const v7 = constructor().Float16Array;

    const v12 = new ArrayBuffer(1024, { maxByteLength: 268435441 });

    const v13 = new v7(v12);

    return v13;

}

f3[Symbol.species] = f3;

v2.constructor = f3;

v2.slice();