
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    const v3 = Array(a2);
FuzzerInjectionPoint(3);
    v3[92] = f1;
FuzzerInjectionPoint(4);
    const v4 = [4,129,4294967295,127,536870888,65537,-34973,-2147483648,-58606,-2147483647];
FuzzerInjectionPoint(5);
    v4[9] = v4;
FuzzerInjectionPoint(6);
    [-16787,-1098236850];
FuzzerInjectionPoint(7);
    [1073741824,36407,-29042,-10,-39735];
FuzzerInjectionPoint(8);
    const v7 = [1000000000.0,185453.66805808875,887.1083108101639,-Infinity,2.2250738585072014e-308,-9.96501636426367e+307];
FuzzerInjectionPoint(9);
    const v9 = ({ __proto__: v3, ...v7 }).toLocaleString();
FuzzerInjectionPoint(10);
    v9.match(v9);
FuzzerInjectionPoint(11);
    return f1;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
try { f1(Array); } catch (e) {}
FuzzerInjectionPoint(14);