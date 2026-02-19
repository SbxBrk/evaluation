
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1 = 835;
FuzzerInjectionPoint(2);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(3);
    v1 = a5 >>> a5;
FuzzerInjectionPoint(4);
    const v7 = {};
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f2();
FuzzerInjectionPoint(7);
f2();
FuzzerInjectionPoint(8);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(9);
f2();
FuzzerInjectionPoint(10);