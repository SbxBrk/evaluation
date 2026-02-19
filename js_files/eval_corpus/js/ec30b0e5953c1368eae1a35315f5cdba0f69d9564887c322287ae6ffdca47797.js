
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 extends Array {

    constructor(a4, a5, a6, a7) {
FuzzerInjectionPoint(3);
        super(2565);
FuzzerInjectionPoint(4);
    }

}
FuzzerInjectionPoint(6);
function f8(a9, a10, a11) {
FuzzerInjectionPoint(7);
    new C2(a9, C2, f8, a9);
FuzzerInjectionPoint(8);
    return Array;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f8();
FuzzerInjectionPoint(11);
f8();
FuzzerInjectionPoint(12);
%OptimizeFunctionOnNextCall(f8);
FuzzerInjectionPoint(13);
new Uint16Array(1073741824);
FuzzerInjectionPoint(14);
f8();