
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 1;

const v1 = v0++;

const v3 = new Float32Array(v0);

function f4() {

    return v1;

}

v3[Symbol.toPrimitive] = f4;

v3[1] = v3;

const v9 = constructor().Float16Array;

const v14 = new ArrayBuffer(1024, { maxByteLength: 268435441 });

const v15 = new v9(v14);

v15.set(v3);