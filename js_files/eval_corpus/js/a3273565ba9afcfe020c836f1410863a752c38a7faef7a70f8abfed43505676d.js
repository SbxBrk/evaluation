
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    constructor(a2) {
FuzzerInjectionPoint(3);
        a2 - a2;
FuzzerInjectionPoint(4);
    }

}
FuzzerInjectionPoint(6);
function f4(a5, a6) {
FuzzerInjectionPoint(7);
    return 4096n;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
C0[Symbol.toPrimitive] = f4;
FuzzerInjectionPoint(10);
new C0(C0);