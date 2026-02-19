
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    function f4() {
FuzzerInjectionPoint(3);
        const v9 = {

            p(a6, a7) {
FuzzerInjectionPoint(5);
                a7 / a7;
FuzzerInjectionPoint(6);
                return a6;
FuzzerInjectionPoint(7);
            },

        };
FuzzerInjectionPoint(9);
        v9["p"]("p", "p").charAt("p");
FuzzerInjectionPoint(10);
        return f4;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    f4();
FuzzerInjectionPoint(13);
    const v14 = Array(122);
FuzzerInjectionPoint(14);
    v14.fill(f0);
FuzzerInjectionPoint(15);
    const v16 = /TB(?<a>.)\k<a>abc|def|ghi(ab)\1[\cA](?:a{5,1000000}){3,1000000}/mudgy;
FuzzerInjectionPoint(16);
    const v17 = [1000000000.0,185453.66805808875,887.1083108101639,-Infinity,2.2250738585072014e-308,-9.96501636426367e+307];
FuzzerInjectionPoint(17);
    const v19 = ({ __proto__: v14, ...v17 }).toLocaleString();
FuzzerInjectionPoint(18);
    v19.match(v19);
FuzzerInjectionPoint(19);
    return v16;
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
try { f0(); } catch (e) {}