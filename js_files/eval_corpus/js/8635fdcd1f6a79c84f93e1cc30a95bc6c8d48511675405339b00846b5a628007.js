
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4) {
FuzzerInjectionPoint(2);
    a4 ?? a4;
FuzzerInjectionPoint(3);
    Array(581).constructor(13261n);
FuzzerInjectionPoint(4);
    return 13261n;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v9 = f2.prototype;
FuzzerInjectionPoint(7);
v9.constructor();
FuzzerInjectionPoint(8);
f2(f2, v9);
FuzzerInjectionPoint(9);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(10);
f2();
FuzzerInjectionPoint(11);