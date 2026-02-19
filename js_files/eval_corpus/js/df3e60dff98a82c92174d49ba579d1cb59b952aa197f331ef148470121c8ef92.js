
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {
FuzzerInjectionPoint(2);
    class C4 {

    }
FuzzerInjectionPoint(4);
    try {
FuzzerInjectionPoint(5);
        C4.trunc(a3, f1);
FuzzerInjectionPoint(6);
    } catch(e6) {
FuzzerInjectionPoint(7);
        const v7 = e6.name;
FuzzerInjectionPoint(8);
        try { v7.localeCompare("p"); } catch (e) {}
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    return "p";
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f1();
FuzzerInjectionPoint(13);
f1();
FuzzerInjectionPoint(14);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(15);
f1();