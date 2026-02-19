
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [0.10281860495791983,-882934.3575712838,5.086074806086066e+307,1000000000.0,477.97019146969615,-2.2250738585072014e-308,34410.487750383676,Infinity,-1.1265646683982815e+308];
FuzzerInjectionPoint(2);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(3);
    7517 / a2;
FuzzerInjectionPoint(4);
    const v9 = new WeakMap();
FuzzerInjectionPoint(5);
    const v10 = v9.delete();
FuzzerInjectionPoint(6);
    class C11 {

        268435440 = v10;

        static [WeakMap] = v9;

        static ["l9id"] = WeakMap;

    }
FuzzerInjectionPoint(11);
    return 7517;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
const v12 = f1(v0, v0, v0);
FuzzerInjectionPoint(14);
const v13 = f1(v0);
FuzzerInjectionPoint(15);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(16);
f1(v12, v13, v0);