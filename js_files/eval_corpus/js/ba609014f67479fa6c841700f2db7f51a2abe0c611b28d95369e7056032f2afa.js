
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Int8Array();
FuzzerInjectionPoint(2);
function f4(a5, a6, a7) {
FuzzerInjectionPoint(3);
    a7 >>> a7;
FuzzerInjectionPoint(4);
    v1.copyWithin();
FuzzerInjectionPoint(5);
    `-131369377${a6}13634`;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f4();
FuzzerInjectionPoint(8);
f4();
FuzzerInjectionPoint(9);
%OptimizeMaglevOnNextCall(f4);
FuzzerInjectionPoint(10);
f4();
FuzzerInjectionPoint(11);