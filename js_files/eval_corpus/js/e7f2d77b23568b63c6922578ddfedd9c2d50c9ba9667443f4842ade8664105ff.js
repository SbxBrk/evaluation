
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    Math || -4;
FuzzerInjectionPoint(3);
    const v7 = Array(122);
FuzzerInjectionPoint(4);
    v7.fill(f0);
FuzzerInjectionPoint(5);
    class C10 {

        static {
FuzzerInjectionPoint(7);
            super.a += -50785;
FuzzerInjectionPoint(8);
        }

    }
FuzzerInjectionPoint(10);
    const v12 = [1000000000.0,185453.66805808875,887.1083108101639,-Infinity,2.2250738585072014e-308,-9.96501636426367e+307];
FuzzerInjectionPoint(11);
    const v14 = ({ __proto__: v7, ...v12 }).toLocaleString();
FuzzerInjectionPoint(12);
    v14.match(v14);
FuzzerInjectionPoint(13);
    return Array;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
try { f0(f0); } catch (e) {}