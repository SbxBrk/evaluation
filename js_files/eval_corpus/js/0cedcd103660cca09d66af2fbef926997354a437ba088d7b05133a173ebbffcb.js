
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 {

}
FuzzerInjectionPoint(3);
class C3 {

    #toString(a5, a6, a7, a8) {
FuzzerInjectionPoint(5);
        return a5;
FuzzerInjectionPoint(6);
    }

}
FuzzerInjectionPoint(8);
class C9 extends C3 {

    constructor(a11, a12, a13) {
FuzzerInjectionPoint(10);
        super();
FuzzerInjectionPoint(11);
        %OptimizeMaglevOnNextCall(C9);
FuzzerInjectionPoint(12);
    }

}
FuzzerInjectionPoint(14);
const v14 = new C9();
FuzzerInjectionPoint(15);
new C9(v14, C9, v14);
FuzzerInjectionPoint(16);
new C9();
FuzzerInjectionPoint(17);
try { C2["o"](65537); } catch (e) {}