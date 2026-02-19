
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-9.658692813954496e+307,0.8968063214555713,5.0,1.7976931348623157e+308,5.0,0.9096919067167715,1e-15];
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    const v2 = [];
FuzzerInjectionPoint(4);
    const v4 = [];
FuzzerInjectionPoint(5);
    try { v4(Map, ...v4, ...v4, ...v2, ...v2, ...v0); } catch (e) {}
FuzzerInjectionPoint(6);
    function f6(a7, a8, a9, a10) {
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f1();
FuzzerInjectionPoint(10);
f1();
FuzzerInjectionPoint(11);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(12);
f1();
FuzzerInjectionPoint(13);