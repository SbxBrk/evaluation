
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new SharedArrayBuffer(1205);
FuzzerInjectionPoint(2);
const v4 = new Int8Array(v2);
FuzzerInjectionPoint(3);
function f5(a6) {
FuzzerInjectionPoint(4);
    return v4;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f5[Symbol.species] = f5;
FuzzerInjectionPoint(7);
v4.constructor = f5;
FuzzerInjectionPoint(8);
v4.slice();
FuzzerInjectionPoint(9);