
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    a1 ?? a1;
FuzzerInjectionPoint(3);
    let v6;
FuzzerInjectionPoint(4);
    try { v6 = Set.bind(); } catch (e) {}
FuzzerInjectionPoint(5);
    /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(6);
    function f8(a9, a10, a11) {
FuzzerInjectionPoint(7);
        const v13 = Math.sin(Math);
FuzzerInjectionPoint(8);
        return v13 ^ v13;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    const v15 = Array(122);
FuzzerInjectionPoint(11);
    v15.fill(f0);
FuzzerInjectionPoint(12);
    const v17 = [1000000000.0,185453.66805808875,887.1083108101639,-Infinity,2.2250738585072014e-308,-9.96501636426367e+307];
FuzzerInjectionPoint(13);
    const v19 = ({ __proto__: v15, ...v17 }).toLocaleString(f0, 122, a1, 122, v6);
FuzzerInjectionPoint(14);
    v19.match(v19);
FuzzerInjectionPoint(15);
    return Array;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
try { f0(); } catch (e) {}
FuzzerInjectionPoint(18);