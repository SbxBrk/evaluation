
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    const v4 = Array(122);
FuzzerInjectionPoint(3);
    [];
FuzzerInjectionPoint(4);
    (13n).constructor;
FuzzerInjectionPoint(5);
    [16,36452,-13191,-9007199254740990,-1073741824,-4,-9223372036854775808];
FuzzerInjectionPoint(6);
    [-11,9007199254740992,-65537,1150860477,-4294967296,-21502,-1,-16,1891905296];
FuzzerInjectionPoint(7);
    [65536,-34593,-4294967297];
FuzzerInjectionPoint(8);
    v4.fill(f0);
FuzzerInjectionPoint(9);
    const v12 = [1000000000.0,185453.66805808875,887.1083108101639,-Infinity,2.2250738585072014e-308,-9.96501636426367e+307];
FuzzerInjectionPoint(10);
    const v14 = ({ __proto__: v4, ...v12 }).toLocaleString();
FuzzerInjectionPoint(11);
    v14.match(v14);
FuzzerInjectionPoint(12);
    return f0;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
try { f0(); } catch (e) {}
FuzzerInjectionPoint(15);