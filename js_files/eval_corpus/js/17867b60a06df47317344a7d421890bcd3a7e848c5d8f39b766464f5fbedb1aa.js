
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    Math.log10(Math);
FuzzerInjectionPoint(3);
    const v7 = [0.10281860495791983,-882934.3575712838,5.086074806086066e+307,1000000000.0,477.97019146969615,-2.2250738585072014e-308,34410.487750383676,Infinity,-1.1265646683982815e+308];
FuzzerInjectionPoint(4);
    try { v7.reduceRight(256); } catch (e) {}
FuzzerInjectionPoint(5);
    const v11 = new Int32Array(a3, 256);
FuzzerInjectionPoint(6);
    v11.entries();
FuzzerInjectionPoint(7);
    function f13(a14, a15, a16) {
FuzzerInjectionPoint(8);
        -a14;
FuzzerInjectionPoint(9);
        return v11;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    f13(4);
FuzzerInjectionPoint(12);
    %OptimizeFunctionOnNextCall(f13);
FuzzerInjectionPoint(13);
    return a3;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f1();
FuzzerInjectionPoint(16);
f1();
FuzzerInjectionPoint(17);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(18);
f1();
FuzzerInjectionPoint(19);