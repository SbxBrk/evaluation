
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    let v4;
FuzzerInjectionPoint(3);
    try { v4 = a1(); } catch (e) {}
FuzzerInjectionPoint(4);
    class C5 {

    }
FuzzerInjectionPoint(6);
    C5.toString(C5, v4, a2);
FuzzerInjectionPoint(7);
    a1.g = a1;
FuzzerInjectionPoint(8);
    return v4;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f0(f0);
FuzzerInjectionPoint(11);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(12);
f0(f0);