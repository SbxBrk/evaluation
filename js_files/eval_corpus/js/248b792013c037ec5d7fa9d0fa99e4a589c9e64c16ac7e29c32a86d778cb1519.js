
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint16Array(4);
FuzzerInjectionPoint(2);
const v7 = new Int32Array(2496);
FuzzerInjectionPoint(3);
function f8(a9, a10) {
FuzzerInjectionPoint(4);
    return 4;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
function f11() {
FuzzerInjectionPoint(7);
    return v2;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f8[Symbol.species] = f11;
FuzzerInjectionPoint(10);
v7.constructor = f8;
FuzzerInjectionPoint(11);
v7.slice(-46043, 3);
FuzzerInjectionPoint(12);