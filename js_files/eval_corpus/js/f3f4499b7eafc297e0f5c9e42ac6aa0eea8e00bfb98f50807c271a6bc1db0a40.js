
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    class C4 {

        m(a6) {
FuzzerInjectionPoint(4);
            65536 in "h";
FuzzerInjectionPoint(5);
        }

    }
FuzzerInjectionPoint(7);
    const v8 = new C4();
FuzzerInjectionPoint(8);
    try { v8.m(v8, 65536, a1, f0); } catch (e) {}
FuzzerInjectionPoint(9);
    return "h";
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f0();
FuzzerInjectionPoint(12);
const v11 = f0(f0);
FuzzerInjectionPoint(13);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(14);
f0(v11);