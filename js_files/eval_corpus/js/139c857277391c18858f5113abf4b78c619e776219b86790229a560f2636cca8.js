
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f1() {
FuzzerInjectionPoint(5);
    return f0;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v2 = [f1,f1,f1];
FuzzerInjectionPoint(8);
function F3(a5, a6, a7) {
FuzzerInjectionPoint(9);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(10);
    this.g = a7;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
const v8 = new F3(f1, f0, v2);
FuzzerInjectionPoint(13);
const v12 = Array(122);
FuzzerInjectionPoint(14);
const v13 = [1000000000.0,185453.66805808875,887.1083108101639,-Infinity,2.2250738585072014e-308,-9.96501636426367e+307];
FuzzerInjectionPoint(15);
const v15 = ({ __proto__: v12, ...v13 }).toLocaleString(v12, "Znc", 122);
FuzzerInjectionPoint(16);
function F16() {
FuzzerInjectionPoint(17);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
const v18 = new F16();
FuzzerInjectionPoint(20);
v18.toJSON = v15;
FuzzerInjectionPoint(21);
JSON.parse(JSON.stringify([v8,{ [F16]: "Znc" },v18]));
FuzzerInjectionPoint(22);