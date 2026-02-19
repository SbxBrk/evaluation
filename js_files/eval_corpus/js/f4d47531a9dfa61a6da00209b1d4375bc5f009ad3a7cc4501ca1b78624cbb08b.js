
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4) {
FuzzerInjectionPoint(2);
    a3 - a3;
FuzzerInjectionPoint(3);
    Array.name = Array;
FuzzerInjectionPoint(4);
    Array(581).constructor(13261n);
FuzzerInjectionPoint(5);
    return 581;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f2.prototype.constructor();
FuzzerInjectionPoint(8);
f2();
FuzzerInjectionPoint(9);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(10);
f2(f2, 581);
FuzzerInjectionPoint(11);