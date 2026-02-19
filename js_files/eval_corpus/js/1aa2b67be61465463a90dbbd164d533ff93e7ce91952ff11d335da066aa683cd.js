
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
class C2 {

    n(a4, a5) {
FuzzerInjectionPoint(6);
        this instanceof a5.__proto__;
FuzzerInjectionPoint(7);
    }

}
FuzzerInjectionPoint(9);
const v8 = new C2();
FuzzerInjectionPoint(10);
try { v8.n(F0, F0); } catch (e) {}