
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    function f2() {
FuzzerInjectionPoint(4);
        const v4 = Array();
FuzzerInjectionPoint(5);
        ({ __proto__: v4 }).pop();
FuzzerInjectionPoint(6);
        return this;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    f2();
FuzzerInjectionPoint(9);
    f2();
FuzzerInjectionPoint(10);
    %OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(11);
    f2();
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
new F0();
FuzzerInjectionPoint(14);
new F0();
FuzzerInjectionPoint(15);