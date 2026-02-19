
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v1 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(3);
    v1.findLast(f0, v1);
FuzzerInjectionPoint(4);
    return f0;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v4 = Array(Array);
FuzzerInjectionPoint(7);
v4[69] = f0;
FuzzerInjectionPoint(8);
const v5 = [1000000000.0,185453.66805808875,887.1083108101639,-Infinity,2.2250738585072014e-308,-9.96501636426367e+307];
FuzzerInjectionPoint(9);
const v6 = { __proto__: v4, ...v5 };
FuzzerInjectionPoint(10);
const v7 = v6.toLocaleString();
FuzzerInjectionPoint(11);
v7.toLowerCase(v6, v4, v5, f0).localeCompare(v7);
FuzzerInjectionPoint(12);