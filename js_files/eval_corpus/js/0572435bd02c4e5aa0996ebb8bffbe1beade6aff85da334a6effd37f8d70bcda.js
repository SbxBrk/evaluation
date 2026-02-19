
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = -Infinity;
FuzzerInjectionPoint(2);
class C5 {

}
FuzzerInjectionPoint(4);
const v6 = [0.10281860495791983,-882934.3575712838,5.086074806086066e+307,1000000000.0,477.97019146969615,-2.2250738585072014e-308,34410.487750383676,Infinity,-1.1265646683982815e+308];
FuzzerInjectionPoint(5);
v6.g = 0.09116304901975669;
FuzzerInjectionPoint(6);
const v7 = [-1000000.0];
FuzzerInjectionPoint(7);
function f8(a9, a10, a11) {
FuzzerInjectionPoint(8);
    a9.g = a9;
FuzzerInjectionPoint(9);
    const v12 = a11 & a11;
FuzzerInjectionPoint(10);
    v12 / v12;
FuzzerInjectionPoint(11);
    a11 / a11;
FuzzerInjectionPoint(12);
    const v15 = { h: v7 };
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
Object.defineProperty(f8, "g", { writable: true, enumerable: true, value: v4 });
FuzzerInjectionPoint(15);
const v16 = f8(f8);
FuzzerInjectionPoint(16);
try { v16(); } catch (e) {}
FuzzerInjectionPoint(17);
f8(v6);
FuzzerInjectionPoint(18);
%OptimizeMaglevOnNextCall(f8);
FuzzerInjectionPoint(19);
f8(f8);