
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    function f5(a6, a7) {
FuzzerInjectionPoint(4);
        a6 - a6;
FuzzerInjectionPoint(5);
        const v10 = Array(581);
FuzzerInjectionPoint(6);
        v10.constructor(13261n);
FuzzerInjectionPoint(7);
        return v10;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    const v12 = f5.prototype;
FuzzerInjectionPoint(10);
    v12.constructor(v12);
FuzzerInjectionPoint(11);
    v12.constructor();
FuzzerInjectionPoint(12);
    %OptimizeMaglevOnNextCall(f5);
FuzzerInjectionPoint(13);
    f5();
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
new F0();
FuzzerInjectionPoint(16);