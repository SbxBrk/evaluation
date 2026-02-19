
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    /TB(?<a>.)\k<a>abc|def|ghi(ab)\1[\cA](?:a{5,1000000}){3,1000000}/mudgy;
FuzzerInjectionPoint(3);
    const v5 = /7[\cA](?<a>(?<b>(?<c>(?<d>.).).).)+/udgi;
FuzzerInjectionPoint(4);
    const v6 = Array(122);
FuzzerInjectionPoint(5);
    v6.fill(f0);
FuzzerInjectionPoint(6);
    const v8 = { __proto__: v6 };
FuzzerInjectionPoint(7);
    const v9 = v8.toLocaleString(v8, f0, v5);
FuzzerInjectionPoint(8);
    v9.match(v9);
FuzzerInjectionPoint(9);
    return f0;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
try { f0(); } catch (e) {}
FuzzerInjectionPoint(12);