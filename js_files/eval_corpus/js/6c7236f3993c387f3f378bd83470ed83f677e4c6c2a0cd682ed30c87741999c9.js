
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    /TB(?<a>.)\k<a>abc|def|ghi(ab)\1[\cA](?:a{5,1000000}){3,1000000}/mudgy;
FuzzerInjectionPoint(3);
    const v11 = {

        n(a6, a7, a8, a9) {
FuzzerInjectionPoint(5);
            return /[^A\[\]\{\}\(\)\%\^\ (?<a>.)\k<a>]/mdg;
FuzzerInjectionPoint(6);
        },

    };
FuzzerInjectionPoint(8);
    const v12 = Array(122);
FuzzerInjectionPoint(9);
    v12.fill(f0);
FuzzerInjectionPoint(10);
    const v14 = [1000000000.0,185453.66805808875,887.1083108101639,-Infinity,2.2250738585072014e-308,-9.96501636426367e+307];
FuzzerInjectionPoint(11);
    const v16 = ({ __proto__: v12, ...v14 }).toLocaleString();
FuzzerInjectionPoint(12);
    v16.match(v16);
FuzzerInjectionPoint(13);
    return v11;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
try { f0(); } catch (e) {}