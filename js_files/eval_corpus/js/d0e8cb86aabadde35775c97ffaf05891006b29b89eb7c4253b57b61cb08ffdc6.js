
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new SharedArrayBuffer(2496);
FuzzerInjectionPoint(2);
const v6 = new Int32Array(v4);
FuzzerInjectionPoint(3);
function f7(a8, a9) {
FuzzerInjectionPoint(4);
    return Int32Array;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
function f10() {
FuzzerInjectionPoint(7);
    const v13 = new Float32Array(113);
FuzzerInjectionPoint(8);
    return v13;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f7[Symbol.species] = f10;
FuzzerInjectionPoint(11);
v6.constructor = f7;
FuzzerInjectionPoint(12);
v6.slice(-46043, 3);
FuzzerInjectionPoint(13);