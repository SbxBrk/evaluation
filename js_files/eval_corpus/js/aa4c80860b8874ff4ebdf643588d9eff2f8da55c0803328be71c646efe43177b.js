
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    Object.seal(this);
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
class C4 extends F0 {

    #toString(a6) {
FuzzerInjectionPoint(7);
    }

}
FuzzerInjectionPoint(9);
new C4();