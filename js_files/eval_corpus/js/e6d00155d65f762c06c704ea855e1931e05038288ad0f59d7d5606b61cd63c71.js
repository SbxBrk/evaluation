
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v4 = constructor();
FuzzerInjectionPoint(5);
function f6() {
FuzzerInjectionPoint(6);
    return v4;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
class C7 extends f6 {

    #e = BigUint64Array;

    [F0] = constructor;

}
FuzzerInjectionPoint(12);
new C7();
FuzzerInjectionPoint(13);
try { new C7(); } catch (e) {}