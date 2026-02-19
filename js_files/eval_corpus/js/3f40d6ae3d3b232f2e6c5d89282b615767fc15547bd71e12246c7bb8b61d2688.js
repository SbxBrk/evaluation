
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 {

}
FuzzerInjectionPoint(3);
Math.log10();
FuzzerInjectionPoint(4);
const v5 = [0.10281860495791983,-882934.3575712838,5.086074806086066e+307,1000000000.0,477.97019146969615,-2.2250738585072014e-308,34410.487750383676,Infinity,-1.1265646683982815e+308];
FuzzerInjectionPoint(5);
const v6 = [-1000000.0];
FuzzerInjectionPoint(6);
function f7(a8, a9, a10) {
FuzzerInjectionPoint(7);
    a8.caller;
FuzzerInjectionPoint(8);
    a8.g = a8;
FuzzerInjectionPoint(9);
    const v12 = a10 & a10;
FuzzerInjectionPoint(10);
    v12 / v12;
FuzzerInjectionPoint(11);
    a10 / a10;
FuzzerInjectionPoint(12);
    const v15 = { h: v6, [2]: 268435456 };
FuzzerInjectionPoint(13);
    let v16;
FuzzerInjectionPoint(14);
    try { v16 = v15.isPrototypeOf(268435456); } catch (e) {}
FuzzerInjectionPoint(15);
    !v16;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f7(f7, C2);
FuzzerInjectionPoint(18);
f7(v5, v6);
FuzzerInjectionPoint(19);
%OptimizeMaglevOnNextCall(f7);
FuzzerInjectionPoint(20);
f7(f7);