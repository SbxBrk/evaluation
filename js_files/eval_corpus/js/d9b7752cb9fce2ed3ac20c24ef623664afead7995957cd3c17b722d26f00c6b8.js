
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v2 = arguments.__lookupSetter__;
FuzzerInjectionPoint(3);
    let v3;
FuzzerInjectionPoint(4);
    try { v3 = v2(f0, v2); } catch (e) {}
FuzzerInjectionPoint(5);
    function f4(a5, a6, a7, a8) {
FuzzerInjectionPoint(6);
        return a5;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    return f4.apply(v3, arguments);
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f0();
FuzzerInjectionPoint(11);
f0();
FuzzerInjectionPoint(12);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(13);
f0();
FuzzerInjectionPoint(14);