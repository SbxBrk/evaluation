
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function* f0(a1, a2) {
FuzzerInjectionPoint(2);
    return a1;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v3 = f0();
FuzzerInjectionPoint(5);
function f4(a5, a6, a7) {
FuzzerInjectionPoint(6);
    try { v3.throw(103); } catch (e) {}
FuzzerInjectionPoint(7);
    return 103;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f4();
FuzzerInjectionPoint(10);
f4();
FuzzerInjectionPoint(11);
%OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(12);
f4();
FuzzerInjectionPoint(13);