
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
class C1 extends C0 {

    constructor(a3, a4, a5) {
FuzzerInjectionPoint(5);
        super(eval(C1));
FuzzerInjectionPoint(6);
        %OptimizeMaglevOnNextCall(C1);
FuzzerInjectionPoint(7);
    }

}
FuzzerInjectionPoint(9);
new C1();
FuzzerInjectionPoint(10);
new C1();
FuzzerInjectionPoint(11);
new C1();