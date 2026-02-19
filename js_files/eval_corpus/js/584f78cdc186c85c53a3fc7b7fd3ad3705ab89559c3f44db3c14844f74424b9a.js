
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new Uint16Array(256);
FuzzerInjectionPoint(2);
function f5(a6, a7) {
FuzzerInjectionPoint(3);
    return 256;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
f5[Symbol.species] = Uint8ClampedArray;
FuzzerInjectionPoint(6);
v4.constructor = f5;
FuzzerInjectionPoint(7);
v4.slice();
FuzzerInjectionPoint(8);