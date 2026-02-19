
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2, a3) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    function f4() {
FuzzerInjectionPoint(4);
        return Math.log(Math);
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    f4();
FuzzerInjectionPoint(7);
    f4();
FuzzerInjectionPoint(8);
    %OptimizeMaglevOnNextCall(f4);
FuzzerInjectionPoint(9);
    f4();
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const v10 = new F0();
FuzzerInjectionPoint(12);
const t11 = v10.constructor;
FuzzerInjectionPoint(13);
new t11();
FuzzerInjectionPoint(14);