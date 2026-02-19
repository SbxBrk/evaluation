
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = Array();
FuzzerInjectionPoint(2);
v2[52] = 16;
FuzzerInjectionPoint(3);
let v3;
FuzzerInjectionPoint(4);
try { v3 = v2.findIndex(); } catch (e) {}
FuzzerInjectionPoint(5);
const v5 = [-15,65536,-9223372036854775808];
FuzzerInjectionPoint(6);
function f6() {
FuzzerInjectionPoint(7);
    v2.length >>= 12;
FuzzerInjectionPoint(8);
    return f6;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
v5.valueOf = f6;
FuzzerInjectionPoint(11);
v2.includes(v3, v5);
FuzzerInjectionPoint(12);