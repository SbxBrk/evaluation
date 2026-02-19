
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    function f3(a4) {
FuzzerInjectionPoint(3);
        function f5(a6, a7, a8) {
FuzzerInjectionPoint(4);
            a4.toString(f5).replace(a6, a4, this, a1);
FuzzerInjectionPoint(5);
            this.console.trace();
FuzzerInjectionPoint(6);
            function f14() {
FuzzerInjectionPoint(7);
                return Array;
FuzzerInjectionPoint(8);
            }
FuzzerInjectionPoint(9);
            %OptimizeMaglevOnNextCall(f14);
FuzzerInjectionPoint(10);
            return f0;
FuzzerInjectionPoint(11);
        }
FuzzerInjectionPoint(12);
        f5(f3, f0, a4);
FuzzerInjectionPoint(13);
        return a1;
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    f3(f3);
FuzzerInjectionPoint(16);
    with (/\11/msgiy) {
FuzzerInjectionPoint(17);
    }
FuzzerInjectionPoint(18);
    const v19 = Array(122);
FuzzerInjectionPoint(19);
    v19.fill(f0);
FuzzerInjectionPoint(20);
    const v21 = [1000000000.0,185453.66805808875,887.1083108101639,-Infinity,2.2250738585072014e-308,-9.96501636426367e+307];
FuzzerInjectionPoint(21);
    const v23 = ({ __proto__: v19, ...v21 }).toLocaleString();
FuzzerInjectionPoint(22);
    v23.match(v23);
FuzzerInjectionPoint(23);
    return 122;
FuzzerInjectionPoint(24);
}
FuzzerInjectionPoint(25);
try { f0(f0); } catch (e) {}
FuzzerInjectionPoint(26);