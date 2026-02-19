
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    const v4 = Array(122);
FuzzerInjectionPoint(3);
    v4.fill(f0);
FuzzerInjectionPoint(4);
    const v6 = [1000000000.0,185453.66805808875,887.1083108101639,-Infinity,2.2250738585072014e-308,-9.96501636426367e+307];
FuzzerInjectionPoint(5);
    const v8 = ({ __proto__: v4, ...v6 }).toLocaleString();
FuzzerInjectionPoint(6);
    v8.match(v8);
FuzzerInjectionPoint(7);
    return Array;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
function f10(a11) {
FuzzerInjectionPoint(10);
    const v12 = `
FuzzerInjectionPoint(11);
        /(?<!)?/mdvsiy;
FuzzerInjectionPoint(12);
    `;
FuzzerInjectionPoint(13);
    return v12;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f0.toString = f10;
FuzzerInjectionPoint(16);
try { f0(f0); } catch (e) {}
FuzzerInjectionPoint(17);