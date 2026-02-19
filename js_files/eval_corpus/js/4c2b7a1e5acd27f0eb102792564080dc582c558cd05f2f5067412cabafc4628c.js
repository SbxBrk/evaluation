
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    const v6 = Array(122);

    const v7 = [1000000000.0,185453.66805808875,887.1083108101639,-Infinity,2.2250738585072014e-308,-9.96501636426367e+307];

    const v9 = ({ __proto__: v6, ...v7 }).toString(Array, f0, Array);

    v9.match(v9);

    return a1;

}

const v13 = { type: "function" };

const v14 = new Worker(f0, v13);

v14.getMessage(v13, Worker);