
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

    constructor(a3, a4, a5) {
FuzzerInjectionPoint(3);
        this[a5] <<= 0.4290329618895984;
FuzzerInjectionPoint(4);
    }

}
FuzzerInjectionPoint(6);
function F6() {
FuzzerInjectionPoint(7);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v8 = new C1(F6, 0.4290329618895984, C1);
FuzzerInjectionPoint(10);
JSON.toJSON = [v8,v8];
FuzzerInjectionPoint(11);
JSON.parse(JSON.stringify(JSON));