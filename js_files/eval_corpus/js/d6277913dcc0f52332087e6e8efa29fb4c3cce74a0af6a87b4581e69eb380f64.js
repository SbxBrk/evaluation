
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {

    return 0.7611801735453207;

}

const v4 = constructor(constructor).Float16Array;

const v9 = new SharedArrayBuffer(9, { maxByteLength: 1024 });

const v10 = new v4(v9);

v10[Symbol.toPrimitive] = f1;

v10[0] = v10;