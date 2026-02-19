
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    #n(a2, a3) {
FuzzerInjectionPoint(3);
    }

}
FuzzerInjectionPoint(5);
class C4 extends C0 {

    constructor(a6, a7) {
FuzzerInjectionPoint(7);
        %OptimizeFunctionOnNextCall(C4);
FuzzerInjectionPoint(8);
        super();
FuzzerInjectionPoint(9);
    }

}
FuzzerInjectionPoint(11);
const v8 = new C4();
FuzzerInjectionPoint(12);
new C4(C4, v8);
FuzzerInjectionPoint(13);
new C4();