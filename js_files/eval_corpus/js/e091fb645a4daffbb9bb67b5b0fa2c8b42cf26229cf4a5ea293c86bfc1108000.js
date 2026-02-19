
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [13437,-29547,-279460372];
FuzzerInjectionPoint(2);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(3);
    try { Math.expm1(); } catch (e) {}
FuzzerInjectionPoint(4);
    Math.log10(Math);
FuzzerInjectionPoint(5);
    const v10 = ~([0.10281860495791983,-882934.3575712838,5.086074806086066e+307,1000000000.0,477.97019146969615,-2.2250738585072014e-308,34410.487750383676,Infinity,-1.1265646683982815e+308])[4];
FuzzerInjectionPoint(6);
    const v11 = v10 % v10;
FuzzerInjectionPoint(7);
    new Int32Array(v0);
FuzzerInjectionPoint(8);
    const v14 = new Int32Array();
FuzzerInjectionPoint(9);
    function f15(a16, a17, a18) {
FuzzerInjectionPoint(10);
        return v14;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    f15().entries().next();
FuzzerInjectionPoint(13);
    return v11;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
const v22 = f1(f1, v0, v0);
FuzzerInjectionPoint(16);
f1(v22, f1, v22);
FuzzerInjectionPoint(17);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(18);
f1();
FuzzerInjectionPoint(19);