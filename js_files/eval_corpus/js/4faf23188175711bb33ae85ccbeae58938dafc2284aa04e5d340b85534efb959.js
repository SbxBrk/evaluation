
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {

    const v4 = Array(122);

    v4.fill(f0);

    ("d").replace(/TB(?<a>.)\k<a>abc|def|ghi(ab)\1[\cA](?:a{5,1000000}){3,1000000}/mudgy, /xyz{1,}^xxx$/vgy);

    const v10 = [1000000000.0,185453.66805808875,887.1083108101639,-Infinity,2.2250738585072014e-308,-9.96501636426367e+307];

    const v12 = ({ __proto__: v4, ...v10 }).toLocaleString();

    v12.match(v12);

    return f0;

}

try { f0(f0); } catch (e) {}