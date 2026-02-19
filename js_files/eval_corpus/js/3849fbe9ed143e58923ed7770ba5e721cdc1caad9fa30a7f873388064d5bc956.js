
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    let v4;
FuzzerInjectionPoint(3);
    try { v4 = ("c").localeCompare(-9007199254740991n, null); } catch (e) {}
FuzzerInjectionPoint(4);
    return v4;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f0();
FuzzerInjectionPoint(7);
f0();
FuzzerInjectionPoint(8);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(9);
f0();
FuzzerInjectionPoint(10);