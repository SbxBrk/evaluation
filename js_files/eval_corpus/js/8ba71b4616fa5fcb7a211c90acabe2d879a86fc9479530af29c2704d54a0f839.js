
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function f1(a2) {
FuzzerInjectionPoint(3);
        a2 ?? a2;
FuzzerInjectionPoint(4);
        const v6 = Array(122);
FuzzerInjectionPoint(5);
        try { v6.fill(f1); } catch (e) {}
FuzzerInjectionPoint(6);
        v6[73] = v6;
FuzzerInjectionPoint(7);
        const v8 = [1000000000.0,185453.66805808875,887.1083108101639,-Infinity,2.2250738585072014e-308,-9.96501636426367e+307];
FuzzerInjectionPoint(8);
        const v10 = ({ __proto__: v6, ...v8 }).toLocaleString();
FuzzerInjectionPoint(9);
        v10.match(v10);
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    try { f1(); } catch (e) {}
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
function f13() {
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
function f14(a15, a16, a17) {
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f0();
FuzzerInjectionPoint(18);