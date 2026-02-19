
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = [0.10281860495791983,-882934.3575712838,5.086074806086066e+307,1000000000.0,477.97019146969615,-2.2250738585072014e-308,34410.487750383676,Infinity,-1.1265646683982815e+308];
FuzzerInjectionPoint(2);
const v4 = [-1000000.0];
FuzzerInjectionPoint(3);
const v5 = [-3.514511838138425e+307,-1.7976931348623157e+308,-1.4515033196894892e+308];
FuzzerInjectionPoint(4);
function f6(a7, a8, a9) {
FuzzerInjectionPoint(5);
    const v10 = {

        h: v4,

        ...v2,

        [2]: 268435456,

        c: a9,

        2: a9,

        b: v5,

        ...v4,

        e: -4,

    };
FuzzerInjectionPoint(15);
    return -4;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
const v11 = f6(v2, v2, -4);
FuzzerInjectionPoint(18);
f6(v11, f6, 268435456);
FuzzerInjectionPoint(19);
Array(Uint32Array);
FuzzerInjectionPoint(20);
%OptimizeMaglevOnNextCall(f6);
FuzzerInjectionPoint(21);
f6(Array, 2, v11);