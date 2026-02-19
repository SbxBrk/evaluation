
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = Symbol.toPrimitive;

const v5 = Float64Array.BYTES_PER_ELEMENT;

const v6 = [0.10281860495791983,-882934.3575712838,5.086074806086066e+307,1000000000.0,477.97019146969615,-2.2250738585072014e-308,34410.487750383676,Infinity,-1.1265646683982815e+308];

function f8(a9, a10, a11) {

    a9++;

    const v13 = Symbol.dispose;

    const v15 = {

        [v13]() {

        },

    };

    using v16 = v15;

    a11++;

    const v18 = { ..."undefined" };

    return v5;

}

try { f8(v1); } catch (e) {}

const v20 = f8(v5, "getOwnPropertyDescriptor", v5);

const v21 = f8(v6, v6, -4);

%OptimizeMaglevOnNextCall(f8);

f8(v21, v21, v20);