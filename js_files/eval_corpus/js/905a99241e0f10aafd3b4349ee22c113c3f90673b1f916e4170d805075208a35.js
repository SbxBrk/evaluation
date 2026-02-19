
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v6 = new ArrayBuffer(256, { maxByteLength: 3709 });
FuzzerInjectionPoint(2);
const v7 = new BigInt64Array(v6);
FuzzerInjectionPoint(3);
function f8(a9, a10) {
FuzzerInjectionPoint(4);
    return 3709;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
function f11(a12) {
FuzzerInjectionPoint(7);
    return v7;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f8[Symbol.species] = f11;
FuzzerInjectionPoint(10);
v7.constructor = f8;
FuzzerInjectionPoint(11);
v7.slice();
FuzzerInjectionPoint(12);