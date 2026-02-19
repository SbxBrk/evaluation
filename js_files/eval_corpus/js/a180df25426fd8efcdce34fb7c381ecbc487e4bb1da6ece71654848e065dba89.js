
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    class C3 {

    }
FuzzerInjectionPoint(4);
    try {
FuzzerInjectionPoint(5);
        C3.trunc(C3);
FuzzerInjectionPoint(6);
    } catch(e5) {
FuzzerInjectionPoint(7);
        const v6 = f0.name;
FuzzerInjectionPoint(8);
        v6 == v6;
FuzzerInjectionPoint(9);
        v6.localeCompare();
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    return a2;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f0(f0, f0());
FuzzerInjectionPoint(14);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(15);
f0();