
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    class C2 extends Uint8ClampedArray {

        constructor(a4, a5) {
FuzzerInjectionPoint(4);
            super();
FuzzerInjectionPoint(5);
            eval();
FuzzerInjectionPoint(6);
            %OptimizeMaglevOnNextCall(C2);
FuzzerInjectionPoint(7);
        }

    }
FuzzerInjectionPoint(9);
    const v8 = new C2(C2, C2);
FuzzerInjectionPoint(10);
    return v8;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f0();
FuzzerInjectionPoint(13);
f0();
FuzzerInjectionPoint(14);
f0();