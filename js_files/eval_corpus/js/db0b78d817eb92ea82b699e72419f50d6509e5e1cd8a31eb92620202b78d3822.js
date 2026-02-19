
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    for (let i4 = 0, i5 = 10;

        (() => {
FuzzerInjectionPoint(4);
            function f6() {
FuzzerInjectionPoint(5);
                try { constructor(); } catch (e) {}
FuzzerInjectionPoint(6);
                return f6;
FuzzerInjectionPoint(7);
            }
FuzzerInjectionPoint(8);
            f6();
FuzzerInjectionPoint(9);
            return i4;
FuzzerInjectionPoint(10);
        })();

        i4++) {
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    const v17 = Array(122);
FuzzerInjectionPoint(14);
    v17.fill(f0);
FuzzerInjectionPoint(15);
    const v19 = [1000000000.0,185453.66805808875,887.1083108101639,-Infinity,2.2250738585072014e-308,-9.96501636426367e+307];
FuzzerInjectionPoint(16);
    const v21 = ({ __proto__: v17, ...v19 }).toLocaleString(a1, a1, f0);
FuzzerInjectionPoint(17);
    v21.match(v21);
FuzzerInjectionPoint(18);
    return Array;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
try { f0(); } catch (e) {}