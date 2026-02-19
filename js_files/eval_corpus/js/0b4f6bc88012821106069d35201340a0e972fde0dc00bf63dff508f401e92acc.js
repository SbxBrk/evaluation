
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Float64Array(512);

const v5 = new Uint16Array(1095);

v5.set(v2);

const v8 = [2.220446049250313e-16,-1.0];

function f9(a10, a11, a12) {

    Object.defineProperty(a10, "g", { writable: true, enumerable: true, value: 129 });

    const v14 = constructor(a10, constructor);

    try { v14.readline(); } catch (e) {}

    Math.expm1(Float64Array);

    const v18 = [0.10281860495791983,-882934.3575712838,5.086074806086066e+307,1000000000.0,477.97019146969615,-2.2250738585072014e-308,34410.487750383676,Infinity,-1.1265646683982815e+308];

    function f19(a20, a21, a22) {

        new Int32Array(v18);

        return constructor;

    }

    f19(v8);

    return a10;

}

const v27 = f9(f9(v8));

%OptimizeFunctionOnNextCall(f9);

f9(v27);