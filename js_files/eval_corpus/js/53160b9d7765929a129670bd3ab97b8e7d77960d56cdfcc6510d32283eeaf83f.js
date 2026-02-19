
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    const v2 = [512,9];
FuzzerInjectionPoint(3);
    v2[1] = v2;
FuzzerInjectionPoint(4);
    function F3(a5, a6) {
FuzzerInjectionPoint(5);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    try { F3.apply(Float64Array, v2); } catch (e) {}
FuzzerInjectionPoint(8);
    return F3;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f1();
FuzzerInjectionPoint(11);
f1();
FuzzerInjectionPoint(12);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(13);
f1();
FuzzerInjectionPoint(14);