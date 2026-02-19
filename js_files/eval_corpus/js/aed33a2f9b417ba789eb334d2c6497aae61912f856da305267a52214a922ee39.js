
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = constructor(constructor, constructor, constructor, constructor, constructor).Float16Array;

const v5 = { maxByteLength: 1024 };

function f7(a8) {

    return 8;

}

const v10 = new SharedArrayBuffer(9, v5);

const v11 = new v2(v10);

v11[Symbol.toPrimitive] = f7;

v11[1] = v11;

new Uint8ClampedArray(v11);