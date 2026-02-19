
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
const v5 = new BigUint64Array();
FuzzerInjectionPoint(4);
function f6() {
FuzzerInjectionPoint(5);
    const v7 = v5.length;
FuzzerInjectionPoint(6);
    v7 - v7;
FuzzerInjectionPoint(7);
    -v7;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f6();
FuzzerInjectionPoint(10);
f6();
FuzzerInjectionPoint(11);
%OptimizeMaglevOnNextCall(f6);
FuzzerInjectionPoint(12);
const v12 = f6();
FuzzerInjectionPoint(13);
v12 ?? v12;
FuzzerInjectionPoint(14);