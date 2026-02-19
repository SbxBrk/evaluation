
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
    const v5 = [27100,3260,5];
FuzzerInjectionPoint(6);
    function f6() {
FuzzerInjectionPoint(7);
        function f7(a8) {
FuzzerInjectionPoint(8);
            return C0;
FuzzerInjectionPoint(9);
        }
FuzzerInjectionPoint(10);
        v5 == f6;
FuzzerInjectionPoint(11);
        C0[f7] <<= 0.4290329618895984;
FuzzerInjectionPoint(12);
        return this;
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    %OptimizeMaglevOnNextCall(f6);
FuzzerInjectionPoint(15);
    f6();
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
new F1();
FuzzerInjectionPoint(18);
new F1();