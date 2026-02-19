
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C4 {

}
FuzzerInjectionPoint(3);
[0.10281860495791983,-882934.3575712838,5.086074806086066e+307,1000000000.0,477.97019146969615,-2.2250738585072014e-308,34410.487750383676,Infinity,-1.1265646683982815e+308];
FuzzerInjectionPoint(4);
[-1000000.0];
FuzzerInjectionPoint(5);
function f9(a10, a11, a12) {
FuzzerInjectionPoint(6);
    function f13() {
FuzzerInjectionPoint(7);
        for (let v15 = 0; v15 < 5; v15++) {
FuzzerInjectionPoint(8);
            const v20 = new ArrayBuffer();
FuzzerInjectionPoint(9);
            const v22 = new DataView(v20);
FuzzerInjectionPoint(10);
            const v23 = v22.setFloat64;
FuzzerInjectionPoint(11);
            try { v23(v20); } catch (e) {}
FuzzerInjectionPoint(12);
            for (let v25 = 0; v25 < 5; v25++) {
FuzzerInjectionPoint(13);
                v15 & v25;
FuzzerInjectionPoint(14);
            }
FuzzerInjectionPoint(15);
        }
FuzzerInjectionPoint(16);
    }
FuzzerInjectionPoint(17);
    f13();
FuzzerInjectionPoint(18);
    f13();
FuzzerInjectionPoint(19);
    %OptimizeMaglevOnNextCall(f13);
FuzzerInjectionPoint(20);
    f13();
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);
f9();