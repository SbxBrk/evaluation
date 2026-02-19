
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Int32Array();
FuzzerInjectionPoint(2);
function f2(a3) {
FuzzerInjectionPoint(3);
    class C5 {

        static n(a7, a8) {
FuzzerInjectionPoint(5);
            "-5" instanceof a7;
FuzzerInjectionPoint(6);
        }

    }
FuzzerInjectionPoint(8);
    try { C5.n(v1); } catch (e) {}
FuzzerInjectionPoint(9);
    return C5;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f2();
FuzzerInjectionPoint(12);
f2(v1);
FuzzerInjectionPoint(13);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(14);
f2();