
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [573.9893593663235,-313.82581122166675,0.006195460295679189,662.2375946651484,-1.7976931348623157e+308,-691.7299718129493,0.46069439346084284,-0.8053847559426419,-1e-15,0.6468337401775599];
FuzzerInjectionPoint(2);
RegExp.__proto__ = v0;
FuzzerInjectionPoint(3);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(4);
    const v6 = v0.entries;
FuzzerInjectionPoint(5);
    try { v6(f2, a3, a5, a5); } catch (e) {}
FuzzerInjectionPoint(6);
    return v0;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f2(f2, f2(), v0);
FuzzerInjectionPoint(9);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(10);
f2();
FuzzerInjectionPoint(11);