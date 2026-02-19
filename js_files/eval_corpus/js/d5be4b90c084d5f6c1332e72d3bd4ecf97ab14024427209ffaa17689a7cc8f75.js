
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
class C3 extends F0 {

    constructor(a5, a6, a7, a8) {
FuzzerInjectionPoint(6);
        super();
FuzzerInjectionPoint(7);
        ("d").replace(/a{0,1}?/usi, /xyz{1,}^xxx$/vgy);
FuzzerInjectionPoint(8);
    }

}
FuzzerInjectionPoint(10);
new C3(C3, F0, C3, C3);