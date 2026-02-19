
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new BigInt64Array();
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    -v1.length;
FuzzerInjectionPoint(4);
    const v6 = Number.isNaN();
FuzzerInjectionPoint(5);
    v6 && v6;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f2.call();
FuzzerInjectionPoint(8);
f2();
FuzzerInjectionPoint(9);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(10);
f2();
FuzzerInjectionPoint(11);