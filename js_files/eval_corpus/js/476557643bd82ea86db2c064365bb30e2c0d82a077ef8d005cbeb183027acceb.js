
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 extends Array {

    constructor(a3, a4) {
FuzzerInjectionPoint(3);
        super(a4);
FuzzerInjectionPoint(4);
    }

}
FuzzerInjectionPoint(6);
function f5(a6, a7) {
FuzzerInjectionPoint(7);
    const v8 = new C1();
FuzzerInjectionPoint(8);
    return v8;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f5(f5, C1);
FuzzerInjectionPoint(11);
f5(C1, C1);
FuzzerInjectionPoint(12);
gc();
FuzzerInjectionPoint(13);
%OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(14);
f5();