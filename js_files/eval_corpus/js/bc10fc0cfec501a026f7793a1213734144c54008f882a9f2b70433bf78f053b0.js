
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    class C4 {

        constructor(a6, a7) {
FuzzerInjectionPoint(4);
            try {
FuzzerInjectionPoint(5);
                constructor &&= Uint8ClampedArray;
FuzzerInjectionPoint(6);
            } catch(e8) {
FuzzerInjectionPoint(7);
            }
FuzzerInjectionPoint(8);
        }

    }
FuzzerInjectionPoint(10);
    new C4();
FuzzerInjectionPoint(11);
    eval(constructor);
FuzzerInjectionPoint(12);
    return eval;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f0();