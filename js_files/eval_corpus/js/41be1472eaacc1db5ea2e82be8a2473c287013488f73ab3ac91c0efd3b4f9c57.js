
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new BigInt64Array();
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    const v3 = v1.length;
FuzzerInjectionPoint(4);
    v3 - v3;
FuzzerInjectionPoint(5);
    const v6 = Number.isNaN();
FuzzerInjectionPoint(6);
    v6 && v6;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f2.call();
FuzzerInjectionPoint(9);
f2();
FuzzerInjectionPoint(10);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(11);
f2();
FuzzerInjectionPoint(12);