
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
BigUint64Array[515];
FuzzerInjectionPoint(2);
const v3 = new BigUint64Array();
FuzzerInjectionPoint(3);
function f4() {
FuzzerInjectionPoint(4);
    -v3.length;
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