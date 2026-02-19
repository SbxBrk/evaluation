
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = Float64Array.BYTES_PER_ELEMENT;
FuzzerInjectionPoint(2);
const v5 = [0.10281860495791983,-882934.3575712838,5.086074806086066e+307,1000000000.0,477.97019146969615,-2.2250738585072014e-308,34410.487750383676,Infinity,-1.1265646683982815e+308];
FuzzerInjectionPoint(3);
function f6(a7, a8, a9) {
FuzzerInjectionPoint(4);
    a9--;
FuzzerInjectionPoint(5);
    try { a7.reduceRight(); } catch (e) {}
FuzzerInjectionPoint(6);
    a9 >> a9;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f6(Float64Array, "getOwnPropertyDescriptor", 1024);
FuzzerInjectionPoint(9);
f6(v3, "getOwnPropertyDescriptor", v3);
FuzzerInjectionPoint(10);
f6(v5, f6, 268435456);
FuzzerInjectionPoint(11);
%OptimizeMaglevOnNextCall(f6);
FuzzerInjectionPoint(12);
f6();
FuzzerInjectionPoint(13);