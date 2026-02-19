
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    const v2 = [0.10281860495791983,-882934.3575712838,5.086074806086066e+307,1000000000.0,477.97019146969615,-2.2250738585072014e-308,34410.487750383676,Infinity,-1.1265646683982815e+308];
FuzzerInjectionPoint(3);
    const v5 = {

        ...v2,

        set b(a4) {
FuzzerInjectionPoint(6);
        },

    };
FuzzerInjectionPoint(8);
    v5[6] = v5;
FuzzerInjectionPoint(9);
    let v6 = 0;
FuzzerInjectionPoint(10);
    do {
FuzzerInjectionPoint(11);
        v6++;
FuzzerInjectionPoint(12);
        const t10 = Array();
FuzzerInjectionPoint(13);
        t10[103] = 8;
FuzzerInjectionPoint(14);
    } while ((() => {
FuzzerInjectionPoint(15);
            const v12 = v6 < 5;
FuzzerInjectionPoint(16);
            v12 && v12;
FuzzerInjectionPoint(17);
            return v12;
FuzzerInjectionPoint(18);
        })())
FuzzerInjectionPoint(19);
    return f0;
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
const v16 = f0(f0.prototype.constructor(f0));
FuzzerInjectionPoint(22);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(23);
f0(v16);