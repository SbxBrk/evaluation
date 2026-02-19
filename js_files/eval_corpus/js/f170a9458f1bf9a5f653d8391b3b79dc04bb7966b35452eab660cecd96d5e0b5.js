
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2, a3) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
class C4 extends F0 {

    constructor(a6, a7, a8) {
FuzzerInjectionPoint(6);
        super();
FuzzerInjectionPoint(7);
        Object.defineProperty(F0, 1, { value: F0 });
FuzzerInjectionPoint(8);
    }

}
FuzzerInjectionPoint(10);
new C4(F0, F0, C4);
FuzzerInjectionPoint(11);
new C4(C4, F0, F0);