
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(3);
    class C6 extends Set {

    }
FuzzerInjectionPoint(5);
    new C6();
FuzzerInjectionPoint(6);
    /a\b!/mugi;
FuzzerInjectionPoint(7);
    const v9 = Array(122);
FuzzerInjectionPoint(8);
    v9.fill(f0);
FuzzerInjectionPoint(9);
    const v11 = [1000000000.0,185453.66805808875,887.1083108101639,-Infinity,2.2250738585072014e-308,-9.96501636426367e+307];
FuzzerInjectionPoint(10);
    const v13 = ({ __proto__: v9, ...v11 }).toLocaleString();
FuzzerInjectionPoint(11);
    v13.match(v13);
FuzzerInjectionPoint(12);
    return f0;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
try { f0(); } catch (e) {}