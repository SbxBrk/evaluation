
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3, a4) {
FuzzerInjectionPoint(2);
    return a1;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v7 = new Int32Array(f0);
FuzzerInjectionPoint(5);
function f8(a9, a10) {
FuzzerInjectionPoint(6);
    return f0;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f8[Symbol.species] = Int8Array;
FuzzerInjectionPoint(9);
v7.constructor = f8;
FuzzerInjectionPoint(10);
v7.slice();
FuzzerInjectionPoint(11);