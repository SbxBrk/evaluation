
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = {};
FuzzerInjectionPoint(2);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(3);
    let {...v5} = v0;
FuzzerInjectionPoint(4);
    v5.h;
FuzzerInjectionPoint(5);
    try { v5(); } catch (e) {}
FuzzerInjectionPoint(6);
    v0.d = a4;
FuzzerInjectionPoint(7);
    v5.c = a2;
FuzzerInjectionPoint(8);
    return a3;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v8 = f1(f1, v0, f1);
FuzzerInjectionPoint(11);
f1();
FuzzerInjectionPoint(12);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(13);
f1(v8, v0, v8);
FuzzerInjectionPoint(14);