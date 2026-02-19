
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2, a3) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    const v4 = [27100,3260,5];
FuzzerInjectionPoint(4);
    function f5() {
FuzzerInjectionPoint(5);
        return v4 == f5;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    %OptimizeMaglevOnNextCall(f5);
FuzzerInjectionPoint(8);
    f5();
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v8 = new F0(F0, F0);
FuzzerInjectionPoint(11);
new F0(v8, v8);
FuzzerInjectionPoint(12);