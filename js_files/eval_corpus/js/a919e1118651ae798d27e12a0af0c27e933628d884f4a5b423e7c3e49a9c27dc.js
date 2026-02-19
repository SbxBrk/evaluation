
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint16Array();
FuzzerInjectionPoint(2);
function F3(a5, a6, a7, a8) {
FuzzerInjectionPoint(3);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
    function f9() {
FuzzerInjectionPoint(5);
        Array(v2.length);
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    f9();
FuzzerInjectionPoint(8);
    %OptimizeMaglevOnNextCall(f9);
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v13 = new F3();
FuzzerInjectionPoint(11);
const v14 = v13.constructor;
FuzzerInjectionPoint(12);
new v14();
FuzzerInjectionPoint(13);
new v14();
FuzzerInjectionPoint(14);