
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new SharedArrayBuffer(159, { maxByteLength: 536870889 });
FuzzerInjectionPoint(2);
const v7 = new Int32Array(v4);
FuzzerInjectionPoint(3);
function f8(a9, a10) {
FuzzerInjectionPoint(4);
    return a9;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f8[Symbol.species] = Int8Array;
FuzzerInjectionPoint(7);
v7.constructor = f8;
FuzzerInjectionPoint(8);
v7.slice();
FuzzerInjectionPoint(9);