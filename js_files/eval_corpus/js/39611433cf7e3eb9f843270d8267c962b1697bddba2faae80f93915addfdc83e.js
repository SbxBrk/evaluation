
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v1 = [3528,128,268435441,-2,-14771,3,9,3,-8,1073741825];
FuzzerInjectionPoint(3);
    class C2 {

    }
FuzzerInjectionPoint(5);
    class C3 {

    }
FuzzerInjectionPoint(7);
    try { C3.apply(C2, v1); } catch (e) {}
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