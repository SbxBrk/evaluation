
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = -2.2250738585072014e-308;
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    if (!(-31824 != [1e-15,Infinity,-0.0,-303621.70858657337,1000000000000.0,5.0,500050.40443096077,306.37482963570915,-370693.81452324695,1e-15])) {
FuzzerInjectionPoint(4);
        v0 = -1.5522750287919307e+308;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    return f2;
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