
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [];
FuzzerInjectionPoint(2);
try { v0.findLast(); } catch (e) {}
FuzzerInjectionPoint(3);
let v2 = -2.2250738585072014e-308;
FuzzerInjectionPoint(4);
v2--;
FuzzerInjectionPoint(5);
function f4(a5, a6) {
FuzzerInjectionPoint(6);
    const v7 = { d: v2 };
FuzzerInjectionPoint(7);
    const v9 = ([-4096,9,-1904627462,24564,593952333,-9223372036854775808,-372294104,-1,4294967296,960407763])[5];
FuzzerInjectionPoint(8);
    const v12 = Array(103);
FuzzerInjectionPoint(9);
    v12[103] = -0.0;
FuzzerInjectionPoint(10);
    v12.includes(v9);
FuzzerInjectionPoint(11);
    v7.b = v7;
FuzzerInjectionPoint(12);
    return v7;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
const v15 = f4(v0, f4);
FuzzerInjectionPoint(15);
v15.e = v15;
FuzzerInjectionPoint(16);
f4();
FuzzerInjectionPoint(17);