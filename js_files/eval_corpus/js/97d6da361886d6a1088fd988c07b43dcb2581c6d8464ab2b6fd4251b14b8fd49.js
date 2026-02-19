
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
class C1 extends C0 {

    constructor(a3, a4, a5) {
FuzzerInjectionPoint(5);
        eval();
FuzzerInjectionPoint(6);
        super();
FuzzerInjectionPoint(7);
        %OptimizeMaglevOnNextCall(C1);
FuzzerInjectionPoint(8);
    }

}
FuzzerInjectionPoint(10);
new C1(C1, C0, C1);
FuzzerInjectionPoint(11);
new C1(C0, C0, C0);
FuzzerInjectionPoint(12);
new C1();