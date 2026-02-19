
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = 536870889 / 536870889;
FuzzerInjectionPoint(2);
function f2(a3) {
FuzzerInjectionPoint(3);
    const v8 = -(v1 / Math.expm1(-1024));
FuzzerInjectionPoint(4);
    const v10 = Math.tan(v8 >> v8);
FuzzerInjectionPoint(5);
    v10 > v10;
FuzzerInjectionPoint(6);
    return -1024;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f2();
FuzzerInjectionPoint(9);
f2();
FuzzerInjectionPoint(10);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(11);
f2(f2);
FuzzerInjectionPoint(12);