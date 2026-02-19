
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new SharedArrayBuffer(106, { maxByteLength: 65536 });
FuzzerInjectionPoint(2);
const v6 = new BigUint64Array(v4);
FuzzerInjectionPoint(3);
function f7(a8, a9) {
FuzzerInjectionPoint(4);
    return v6;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f7[Symbol.species] = f7;
FuzzerInjectionPoint(7);
v6.constructor = f7;
FuzzerInjectionPoint(8);
v6.slice();
FuzzerInjectionPoint(9);