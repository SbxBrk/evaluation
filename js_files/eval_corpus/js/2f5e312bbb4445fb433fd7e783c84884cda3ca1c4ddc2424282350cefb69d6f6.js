
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function F3() {
FuzzerInjectionPoint(5);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v6 = [0.10281860495791983,-882934.3575712838,5.086074806086066e+307,1000000000.0,477.97019146969615,-2.2250738585072014e-308,34410.487750383676,Infinity,-1.1265646683982815e+308];
FuzzerInjectionPoint(8);
function f7(a8, a9, a10) {
FuzzerInjectionPoint(9);
    a8.e = a8;
FuzzerInjectionPoint(10);
    `number${a8}pI${64}-13${64}undefined`;
FuzzerInjectionPoint(11);
    a8 ? a8 : F3;
FuzzerInjectionPoint(12);
    return f0;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f7(f7);
FuzzerInjectionPoint(15);
f7(v6);
FuzzerInjectionPoint(16);
%OptimizeMaglevOnNextCall(f7);
FuzzerInjectionPoint(17);
f7(f0);
FuzzerInjectionPoint(18);