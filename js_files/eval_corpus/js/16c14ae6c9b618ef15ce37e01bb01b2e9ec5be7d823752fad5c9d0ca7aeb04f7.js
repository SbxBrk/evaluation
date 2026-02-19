
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 extends Array {

    constructor(a4, a5, a6, a7) {
FuzzerInjectionPoint(3);
        super(2565);
FuzzerInjectionPoint(4);
    }

    #f;

    #o(a9, a10, a11) {
FuzzerInjectionPoint(7);
    }

}
FuzzerInjectionPoint(9);
function f12(a13, a14, a15) {
FuzzerInjectionPoint(10);
    new C2();
FuzzerInjectionPoint(11);
    return a14;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f12();
FuzzerInjectionPoint(14);
const v18 = f12();
FuzzerInjectionPoint(15);
%OptimizeFunctionOnNextCall(f12);
FuzzerInjectionPoint(16);
f12(C2, v18, Array);