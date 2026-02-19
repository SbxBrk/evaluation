
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Uint8ClampedArray(161);
FuzzerInjectionPoint(2);
function f4() {
FuzzerInjectionPoint(3);
    v3[129] = null;
FuzzerInjectionPoint(4);
    return null;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f4();
FuzzerInjectionPoint(7);
f4();
FuzzerInjectionPoint(8);
%OptimizeMaglevOnNextCall(f4);
FuzzerInjectionPoint(9);
f4();
FuzzerInjectionPoint(10);