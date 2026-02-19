
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 extends Uint8ClampedArray {

    constructor(a3, a4) {
FuzzerInjectionPoint(3);
        try { new.target(); } catch (e) {}
FuzzerInjectionPoint(4);
        super();
FuzzerInjectionPoint(5);
        %OptimizeMaglevOnNextCall(C1);
FuzzerInjectionPoint(6);
    }

}
FuzzerInjectionPoint(8);
new C1();
FuzzerInjectionPoint(9);
new C1();
FuzzerInjectionPoint(10);
new C1();