
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = Symbol.toPrimitive;

const v3 = [0.10281860495791983,-882934.3575712838,5.086074806086066e+307,1000000000.0,477.97019146969615,-2.2250738585072014e-308,34410.487750383676,Infinity,-1.1265646683982815e+308];

function f4(a5, a6, a7) {

    a6++;

    a5++;

    const v10 = [-1000.0,-7.830108226369228,-5.847691283742794e+307,-242.54650287602544,4.0,1000000.0,6.131769061783064,-1.0];

    function f11(a12, a13, a14) {

        Array.fromAsync(v10);

        return a12;

    }

    const v17 = Symbol.dispose;

    const v19 = {

        [v17]() {

        },

    };

    using v20 = v19;

    a7++;

    const v22 = { ..."undefined" };

    return v1;

}

let v23;

try { v23 = f4(v1); } catch (e) {}

f4(v3, v3);

f4();

%OptimizeMaglevOnNextCall(f4);

f4("undefined", Symbol, v23);