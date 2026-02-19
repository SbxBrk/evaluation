
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-7.144890478296236e+307,799.1090676974129,-1.0530889920727712e+308,-6.447502480288665,0.7975850616862644,907439.8298477631,-5.0,-4.0];
FuzzerInjectionPoint(2);
const v1 = [0.9536888603414564,1.5871684065360073e+308,-1e-15,0.2584469935444902,5.0,0.03266505952702903,-1.0,0.7139511404656071];
FuzzerInjectionPoint(3);
function f3(a4, a5, a6) {
FuzzerInjectionPoint(4);
    const v8 = a5 ? 2.2250738585072014e-308 : 16n;
FuzzerInjectionPoint(5);
    v8 % v8;
FuzzerInjectionPoint(6);
    return 2.2250738585072014e-308;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f3(v0, v1);
FuzzerInjectionPoint(9);
f3(f3, f3);
FuzzerInjectionPoint(10);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(11);
f3();
FuzzerInjectionPoint(12);