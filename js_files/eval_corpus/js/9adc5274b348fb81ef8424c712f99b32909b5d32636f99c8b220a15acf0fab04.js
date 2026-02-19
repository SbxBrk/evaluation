
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = Symbol.toPrimitive;

const v3 = [0.10281860495791983,-882934.3575712838,5.086074806086066e+307,1000000000.0,477.97019146969615,-2.2250738585072014e-308,34410.487750383676,Infinity,-1.1265646683982815e+308];

function f4(a5, a6, a7) {

    a6++;

    a5++;

    const v10 = Symbol.dispose;

    const v12 = {

        [v10]() {

        },

    };

    using v13 = v12;

    a7++;

    const v15 = { ..."undefined" };

    return v1;

}

try { f4(v1); } catch (e) {}

f4(v3, v3, "undefined");

f4(v3, v3);

%OptimizeMaglevOnNextCall(f4);

f4();