
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    const v4 = Array(122);
FuzzerInjectionPoint(3);
    /a[a-z][^J(x)(x)(x)\3[\cz]]/sg;
FuzzerInjectionPoint(4);
    /(\2)(\1)+/mudi;
FuzzerInjectionPoint(5);
    /a(?!bbb|bb)c*/vgiy;
FuzzerInjectionPoint(6);
    v4.fill(f0);
FuzzerInjectionPoint(7);
    const v9 = [1000000000.0,185453.66805808875,887.1083108101639,-Infinity,2.2250738585072014e-308,-9.96501636426367e+307];
FuzzerInjectionPoint(8);
    const v11 = ({ __proto__: v4, ...v9 }).toLocaleString();
FuzzerInjectionPoint(9);
    return v11.match(v11);
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
try { f0(f0); } catch (e) {}
FuzzerInjectionPoint(12);