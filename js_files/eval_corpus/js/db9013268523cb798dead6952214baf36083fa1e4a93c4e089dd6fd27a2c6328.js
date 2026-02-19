
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = constructor().Float16Array;

const v7 = new ArrayBuffer(1024, { maxByteLength: 268435441 });

const v8 = new v2(v7);

const v9 = [-Infinity,-1000000000.0,2.220446049250313e-16,-1000000000000.0,-1e-15,NaN,-5.0,-0.0];

v9.__proto__ = v8;

Array(122).concat(v9);