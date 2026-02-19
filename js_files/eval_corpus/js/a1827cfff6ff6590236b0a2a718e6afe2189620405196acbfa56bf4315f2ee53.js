
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = Float64Array.BYTES_PER_ELEMENT;
FuzzerInjectionPoint(2);
const v3 = [0.10281860495791983,-882934.3575712838,5.086074806086066e+307,1000000000.0,477.97019146969615,-2.2250738585072014e-308,34410.487750383676,Infinity,-1.1265646683982815e+308];
FuzzerInjectionPoint(3);
function f4(a5, a6, a7) {
FuzzerInjectionPoint(4);
    a5.reduceRight = 0;
FuzzerInjectionPoint(5);
    try { a5.reduceRight(); } catch (e) {}
FuzzerInjectionPoint(6);
    a7 >> a7;
FuzzerInjectionPoint(7);
    a7 >>> a7;
FuzzerInjectionPoint(8);
    return a7;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f4(v2);
FuzzerInjectionPoint(11);
f4(v3);
FuzzerInjectionPoint(12);
%OptimizeMaglevOnNextCall(f4);
FuzzerInjectionPoint(13);
f4(Array);
FuzzerInjectionPoint(14);