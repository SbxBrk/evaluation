
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new Int32Array(2496);
FuzzerInjectionPoint(2);
function f5(a6, a7) {
FuzzerInjectionPoint(3);
    return 2496;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
function f8() {
FuzzerInjectionPoint(6);
    const v11 = new Float32Array(113);
FuzzerInjectionPoint(7);
    return v11;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f5[Symbol.species] = f8;
FuzzerInjectionPoint(10);
v4.constructor = f5;
FuzzerInjectionPoint(11);
v4.slice(-46043, 3);
FuzzerInjectionPoint(12);