
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    const v4 = Array(122);
FuzzerInjectionPoint(3);
    v4.fill(f0);
FuzzerInjectionPoint(4);
    function f6(a7, a8, a9) {
FuzzerInjectionPoint(5);
        return a1;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    f6(f6, f6(f6, f6, f6));
FuzzerInjectionPoint(8);
    const v12 = [1000000000.0,185453.66805808875,887.1083108101639,-Infinity,2.2250738585072014e-308,-9.96501636426367e+307];
FuzzerInjectionPoint(9);
    const v14 = ({ __proto__: v4, ...v12 }).toLocaleString();
FuzzerInjectionPoint(10);
    v14.match(v14);
FuzzerInjectionPoint(11);
    return f0;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
try { f0(f0); } catch (e) {}
FuzzerInjectionPoint(14);