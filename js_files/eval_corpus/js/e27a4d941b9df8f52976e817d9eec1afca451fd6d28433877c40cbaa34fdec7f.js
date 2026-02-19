
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
const v2 = [2.220446049250313e-16,-1.0];
FuzzerInjectionPoint(4);
const v3 = v2.pop();
FuzzerInjectionPoint(5);
function f4(a5, a6, a7) {
FuzzerInjectionPoint(6);
    a6[1] = a6;
FuzzerInjectionPoint(7);
    const v8 = [0.10281860495791983,-882934.3575712838,5.086074806086066e+307,1000000000.0,477.97019146969615,-2.2250738585072014e-308,34410.487750383676,Infinity,-1.1265646683982815e+308];
FuzzerInjectionPoint(8);
    function f9(a10, a11, a12) {
FuzzerInjectionPoint(9);
        a10.pop(f4, v3);
FuzzerInjectionPoint(10);
        a10.g = Uint8Array;
FuzzerInjectionPoint(11);
        return a6;
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    f9(v2);
FuzzerInjectionPoint(14);
    f9(v8);
FuzzerInjectionPoint(15);
    return v2;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f4(Uint8Array, C0);
FuzzerInjectionPoint(18);
f4(Uint8Array, v2);
FuzzerInjectionPoint(19);
%OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(20);
f4(v2, Uint8Array);