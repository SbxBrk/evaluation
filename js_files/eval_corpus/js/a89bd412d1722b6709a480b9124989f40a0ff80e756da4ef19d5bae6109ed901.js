
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    class C2 {

        p(a4, a5) {
FuzzerInjectionPoint(4);
            g = a4;
FuzzerInjectionPoint(5);
        }

    }
FuzzerInjectionPoint(7);
    const v7 = new C2();
FuzzerInjectionPoint(8);
    try {
FuzzerInjectionPoint(9);
        v7.p();
FuzzerInjectionPoint(10);
    } catch(e9) {
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    return f0;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f0(f0(f0));
FuzzerInjectionPoint(15);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(16);
f0(f0);