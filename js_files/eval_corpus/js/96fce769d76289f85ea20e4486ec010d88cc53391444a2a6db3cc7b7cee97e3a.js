
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2, a3) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    function f4() {
FuzzerInjectionPoint(4);
        typeof null === "function";
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    %OptimizeMaglevOnNextCall(f4);
FuzzerInjectionPoint(7);
    f4();
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v10 = new F0(F0, F0);
FuzzerInjectionPoint(10);
new F0(F0, v10);
FuzzerInjectionPoint(11);