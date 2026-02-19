
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Int32Array(1014);
FuzzerInjectionPoint(2);
const v6 = new Uint16Array(256);
FuzzerInjectionPoint(3);
function f7(a8, a9) {
FuzzerInjectionPoint(4);
    return Symbol;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
function f10(a11) {
FuzzerInjectionPoint(7);
    return v2;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f7[Symbol.species] = f10;
FuzzerInjectionPoint(10);
v6.constructor = f7;
FuzzerInjectionPoint(11);
v6.slice();
FuzzerInjectionPoint(12);