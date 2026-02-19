
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [12,4294967295,-128,362270087,40259,14,-65535,9007199254740991];
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    const v4 = Array(122);
FuzzerInjectionPoint(4);
    const v5 = [1000000000.0,185453.66805808875,887.1083108101639,-Infinity,2.2250738585072014e-308,-9.96501636426367e+307];
FuzzerInjectionPoint(5);
    return ({ __proto__: v4, ...v5 }).toLocaleString();
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
v0[Symbol.toPrimitive] = f1;
FuzzerInjectionPoint(8);
constructor().parseFloat(v0);
FuzzerInjectionPoint(9);