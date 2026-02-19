
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F1(a3) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v6 = new Uint8ClampedArray(54109);
FuzzerInjectionPoint(5);
new F1(F1, ...v6, 4096);
FuzzerInjectionPoint(6);
class C8 {

    constructor(a10, a11) {
FuzzerInjectionPoint(8);
        super.p();
FuzzerInjectionPoint(9);
    }

}