
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    a1 ?? a1;
FuzzerInjectionPoint(3);
    try { Set.bind(122, a1, f0, 122, 122); } catch (e) {}
FuzzerInjectionPoint(4);
    /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(5);
    function f8(a9, a10, a11) {
FuzzerInjectionPoint(6);
        const v13 = Math.sin(Math);
FuzzerInjectionPoint(7);
        v13 ^ v13;
FuzzerInjectionPoint(8);
        return f0;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    let v15;
FuzzerInjectionPoint(11);
    try { v15 = f8.bind(); } catch (e) {}
FuzzerInjectionPoint(12);
    const v16 = Array(122);
FuzzerInjectionPoint(13);
    v16.fill(f0);
FuzzerInjectionPoint(14);
    function f18() {
FuzzerInjectionPoint(15);
        function f19(a20, a21, a22) {
FuzzerInjectionPoint(16);
            function f23() {
FuzzerInjectionPoint(17);
                /a\Bb/mdvi;
FuzzerInjectionPoint(18);
                return v15;
FuzzerInjectionPoint(19);
            }
FuzzerInjectionPoint(20);
            return Array;
FuzzerInjectionPoint(21);
        }
FuzzerInjectionPoint(22);
        return f19;
FuzzerInjectionPoint(23);
    }
FuzzerInjectionPoint(24);
    const v25 = [1000000000.0,185453.66805808875,887.1083108101639,-Infinity,2.2250738585072014e-308,-9.96501636426367e+307];
FuzzerInjectionPoint(25);
    const v27 = ({ __proto__: v16, ...v25 }).toLocaleString();
FuzzerInjectionPoint(26);
    v27.match(v27);
FuzzerInjectionPoint(27);
    return Set;
FuzzerInjectionPoint(28);
}
FuzzerInjectionPoint(29);
try { f0(); } catch (e) {}
FuzzerInjectionPoint(30);