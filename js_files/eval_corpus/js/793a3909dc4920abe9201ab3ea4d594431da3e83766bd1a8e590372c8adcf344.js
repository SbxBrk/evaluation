
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    class C2 {

    }
FuzzerInjectionPoint(4);
    class C3 extends C2 {

        constructor(a5, a6, a7, a8) {
FuzzerInjectionPoint(6);
            try { C2.toString(a8, this); } catch (e) {}
FuzzerInjectionPoint(7);
            super();
FuzzerInjectionPoint(8);
        }

    }
FuzzerInjectionPoint(10);
    new C3(C3, f0, C3, C3);
FuzzerInjectionPoint(11);
    return C2;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
const v11 = f0(f0);
FuzzerInjectionPoint(14);
f0();
FuzzerInjectionPoint(15);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(16);
f0(v11);