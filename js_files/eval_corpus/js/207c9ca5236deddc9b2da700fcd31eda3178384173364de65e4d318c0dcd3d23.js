
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
class C1 extends C0 {

    constructor(a3, a4, a5) {
FuzzerInjectionPoint(5);
        super();
FuzzerInjectionPoint(6);
        %OptimizeMaglevOnNextCall(C1);
FuzzerInjectionPoint(7);
        this[Symbol.hasInstance];
FuzzerInjectionPoint(8);
    }

}
FuzzerInjectionPoint(10);
const v9 = new C1();
FuzzerInjectionPoint(11);
new C1(v9, C1, v9);
FuzzerInjectionPoint(12);
new C1();