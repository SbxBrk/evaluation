
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4) {
FuzzerInjectionPoint(2);
    const t1 = Array(581);
FuzzerInjectionPoint(3);
    t1[580] = a3;
FuzzerInjectionPoint(4);
    return 255;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f2.prototype.constructor(255);
FuzzerInjectionPoint(7);
f2();
FuzzerInjectionPoint(8);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(9);
f2();
FuzzerInjectionPoint(10);