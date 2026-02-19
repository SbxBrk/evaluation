
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2() {
FuzzerInjectionPoint(2);
    return f2;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
new f2();
FuzzerInjectionPoint(5);
Float64Array.toString = f2;
FuzzerInjectionPoint(6);
const v4 = [0.10281860495791983,-882934.3575712838,5.086074806086066e+307,1000000000.0,477.97019146969615,-2.2250738585072014e-308,34410.487750383676,Infinity,-1.1265646683982815e+308];
FuzzerInjectionPoint(7);
function f5(a6, a7, a8) {
FuzzerInjectionPoint(8);
    a6.b = a6;
FuzzerInjectionPoint(9);
    return 4 instanceof Float64Array.toString;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f5(f5);
FuzzerInjectionPoint(12);
f5(v4);
FuzzerInjectionPoint(13);
%OptimizeMaglevOnNextCall(f5);
FuzzerInjectionPoint(14);
f5(f5);
FuzzerInjectionPoint(15);