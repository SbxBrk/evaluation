
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    class C4 {

    }
FuzzerInjectionPoint(4);
    const v5 = new C4();
FuzzerInjectionPoint(5);
    const v6 = v5.constructor;
FuzzerInjectionPoint(6);
    new v6();
FuzzerInjectionPoint(7);
    new v6(a1);
FuzzerInjectionPoint(8);
    const v9 = v5.constructor;
FuzzerInjectionPoint(9);
    ([0.10281860495791983,-882934.3575712838,5.086074806086066e+307,1000000000.0,477.97019146969615,-2.2250738585072014e-308,34410.487750383676,Infinity,-1.1265646683982815e+308]).keys();
FuzzerInjectionPoint(10);
    this.decodeURIComponent(v9);
FuzzerInjectionPoint(11);
    return v6;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
const v14 = f0(f0, f0, f0);
FuzzerInjectionPoint(14);
const v15 = f0(v14, f0, v14);
FuzzerInjectionPoint(15);
f0(v15, v15, v15);
FuzzerInjectionPoint(16);
const v17 = f0();
FuzzerInjectionPoint(17);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(18);
f0(v14, v15, v17);