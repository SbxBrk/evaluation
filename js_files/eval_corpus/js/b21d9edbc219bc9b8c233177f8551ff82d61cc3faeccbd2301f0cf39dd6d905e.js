
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v4 = [0.10281860495791983,-882934.3575712838,5.086074806086066e+307,1000000000.0,477.97019146969615,-2.2250738585072014e-308,34410.487750383676,Infinity,-1.1265646683982815e+308];
FuzzerInjectionPoint(3);
    function f6(a7, a8) {
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    WeakSet[Symbol.toPrimitive] = f6;
FuzzerInjectionPoint(6);
    function f11(a12, a13) {
FuzzerInjectionPoint(7);
        const v14 = a12 <= a12;
FuzzerInjectionPoint(8);
        const v18 = {

            [v14](a16, a17) {
FuzzerInjectionPoint(10);
            },

            [WeakSet]: a13,

        };
FuzzerInjectionPoint(13);
        return v18;
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    v4.find(f11);
FuzzerInjectionPoint(16);
    return f11;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
const v20 = f0();
FuzzerInjectionPoint(19);
const v21 = f0(v20, v20, f0);
FuzzerInjectionPoint(20);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(21);
f0(v21, f0, v21);