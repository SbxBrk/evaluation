
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 extends Array {

    constructor(a4, a5) {
FuzzerInjectionPoint(3);
        super(4);
FuzzerInjectionPoint(4);
    }

}
FuzzerInjectionPoint(6);
function f6(a7, a8) {
FuzzerInjectionPoint(7);
    new C2(f6, a8);
FuzzerInjectionPoint(8);
    return C2;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f6(4, f6(f6, Array));
FuzzerInjectionPoint(11);
gc();
FuzzerInjectionPoint(12);
%OptimizeFunctionOnNextCall(f6);
FuzzerInjectionPoint(13);
f6();