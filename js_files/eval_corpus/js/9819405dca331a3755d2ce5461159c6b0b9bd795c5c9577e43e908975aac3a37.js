
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 238020.07468387508;
FuzzerInjectionPoint(2);
const v1 = [0.765812016288919,-1.3825002588710014e+308,-858175.4673273436,-675567.2068995519,-4.0,0.0];
FuzzerInjectionPoint(3);
const v3 = [0.10281860495791983,-882934.3575712838,5.086074806086066e+307,1000000000.0,477.97019146969615,-2.2250738585072014e-308,34410.487750383676,Infinity,-1.1265646683982815e+308];
FuzzerInjectionPoint(4);
function f5(a6, a7, a8) {
FuzzerInjectionPoint(5);
    if (!a8) {
FuzzerInjectionPoint(6);
        v0 = v1;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    return a8;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f5(f5(v3, v3, -4), f5, 268435456);
FuzzerInjectionPoint(11);
%OptimizeMaglevOnNextCall(f5);
FuzzerInjectionPoint(12);
f5();
FuzzerInjectionPoint(13);