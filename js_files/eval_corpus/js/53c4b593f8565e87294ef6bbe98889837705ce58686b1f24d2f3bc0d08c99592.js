
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function F1(a3, a4, a5) {
FuzzerInjectionPoint(4);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(5);
    function f7(a8, a9) {
FuzzerInjectionPoint(6);
        ("undefined").constructor.fromCharCode(a8).indexOf(C0);
FuzzerInjectionPoint(7);
        return this;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    f7(C0, a3);
FuzzerInjectionPoint(10);
    %OptimizeMaglevOnNextCall(f7);
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
new F1();
FuzzerInjectionPoint(13);
new F1();
FuzzerInjectionPoint(14);
new F1();