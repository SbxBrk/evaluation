
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    class C1 {

    }
FuzzerInjectionPoint(4);
    class C2 extends C1 {

    }
FuzzerInjectionPoint(6);
    function f3(a4, a5) {
FuzzerInjectionPoint(7);
        const v6 = { c: C2 };
FuzzerInjectionPoint(8);
        return f3;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    f3(f3(C1, f0), f0);
FuzzerInjectionPoint(11);
    %OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(12);
    f3();
FuzzerInjectionPoint(13);
    return f3;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f0();
FuzzerInjectionPoint(16);
f0();