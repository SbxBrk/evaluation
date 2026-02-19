
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = constructor().Float16Array;

const v7 = new SharedArrayBuffer(9, { maxByteLength: 4012 });

const v8 = new v3(v7);

for (const v9 in v8) {

}