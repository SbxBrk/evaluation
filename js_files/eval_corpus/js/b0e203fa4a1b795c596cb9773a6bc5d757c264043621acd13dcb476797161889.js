
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v1 = {};
FuzzerInjectionPoint(3);
    v1.a = v1;
FuzzerInjectionPoint(4);
    const v2 = [536870912,4];
FuzzerInjectionPoint(5);
    try { v2(); } catch (e) {}
FuzzerInjectionPoint(6);
    const v4 = v1.a;
FuzzerInjectionPoint(7);
    v4 === v4;
FuzzerInjectionPoint(8);
    return f0;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f0();
FuzzerInjectionPoint(11);
f0();
FuzzerInjectionPoint(12);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(13);
f0();
FuzzerInjectionPoint(14);