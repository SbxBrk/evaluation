
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    eval(a1);
FuzzerInjectionPoint(3);
    class C6 {

        constructor(a8, a9, a10, a11) {
FuzzerInjectionPoint(5);
            Uint32Array = a9;
FuzzerInjectionPoint(6);
        }

    }
FuzzerInjectionPoint(8);
    new C6();
FuzzerInjectionPoint(9);
    return eval;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f0(f0, f0);