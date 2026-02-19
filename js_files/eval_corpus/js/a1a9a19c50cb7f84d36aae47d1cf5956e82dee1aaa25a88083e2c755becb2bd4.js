
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function F1(a3, a4) {
FuzzerInjectionPoint(4);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(5);
    function f5(a6) {
FuzzerInjectionPoint(6);
        return C0;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    const t7 = a3.split;
FuzzerInjectionPoint(9);
    t7.constructor = f5;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
try { new F1(C0); } catch (e) {}