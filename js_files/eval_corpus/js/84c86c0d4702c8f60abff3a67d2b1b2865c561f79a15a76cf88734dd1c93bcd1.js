
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 extends Uint8ClampedArray {

    constructor(a3, a4) {
FuzzerInjectionPoint(3);
        super();
FuzzerInjectionPoint(4);
        %OptimizeMaglevOnNextCall(C1);
FuzzerInjectionPoint(5);
    }

}
FuzzerInjectionPoint(7);
new C1();
FuzzerInjectionPoint(8);
new C1();
FuzzerInjectionPoint(9);
new C1();