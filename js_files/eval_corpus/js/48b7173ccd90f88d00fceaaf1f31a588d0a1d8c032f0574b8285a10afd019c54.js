
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [2.220446049250313e-16,-1.0];
FuzzerInjectionPoint(2);
v1.h = BigUint64Array;
FuzzerInjectionPoint(3);
const v2 = /[\111]/dsiy;
FuzzerInjectionPoint(4);
function f3(a4, a5, a6) {
FuzzerInjectionPoint(5);
    const v7 = [0.10281860495791983,-882934.3575712838,5.086074806086066e+307,1000000000.0,477.97019146969615,-2.2250738585072014e-308,34410.487750383676,Infinity,-1.1265646683982815e+308];
FuzzerInjectionPoint(6);
    function f8(a9, a10, a11) {
FuzzerInjectionPoint(7);
        a9[1] = v2;
FuzzerInjectionPoint(8);
        a9.pop();
FuzzerInjectionPoint(9);
        a9[1] = a9;
FuzzerInjectionPoint(10);
        return a11;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    f8.length;
FuzzerInjectionPoint(13);
    f8(v1);
FuzzerInjectionPoint(14);
    f8(v7);
FuzzerInjectionPoint(15);
    return v7;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f3(v1, v2, f3);
FuzzerInjectionPoint(18);
f3(f3, f3, v2);
FuzzerInjectionPoint(19);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(20);
f3(v2, BigUint64Array, BigUint64Array);
FuzzerInjectionPoint(21);