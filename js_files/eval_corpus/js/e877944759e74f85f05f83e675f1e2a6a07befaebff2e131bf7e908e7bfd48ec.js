
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    this.constructor = -7;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v3 = new F0();
FuzzerInjectionPoint(6);
class C4 {

    #h;

    constructor(a6) {
FuzzerInjectionPoint(9);
        try {
FuzzerInjectionPoint(10);
            v3.#h = a6;
FuzzerInjectionPoint(11);
        } catch(e7) {
FuzzerInjectionPoint(12);
        }
FuzzerInjectionPoint(13);
    }

}
FuzzerInjectionPoint(15);
new C4(F0);