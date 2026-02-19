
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
    function f5() {
FuzzerInjectionPoint(6);
        function f6(a7) {
FuzzerInjectionPoint(7);
        }
FuzzerInjectionPoint(8);
        const v8 = f6();
FuzzerInjectionPoint(9);
        C0[f6] <<= 0.4290329618895984;
FuzzerInjectionPoint(10);
        return v8;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    %OptimizeMaglevOnNextCall(f5);
FuzzerInjectionPoint(13);
    f5();
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
const v11 = new F1();
FuzzerInjectionPoint(16);
new F1(v11, C0);