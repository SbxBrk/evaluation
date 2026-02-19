
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [64,-3,-182387972,-45036,655368479,-983039726];
FuzzerInjectionPoint(2);
const v2 = [-1000000000000.0,1e-15,0.3663333027272164,-5.0];
FuzzerInjectionPoint(3);
let v3;
FuzzerInjectionPoint(4);
try { v3 = v2.findIndex(); } catch (e) {}
FuzzerInjectionPoint(5);
const v4 = [-15,65536,-9223372036854775808];
FuzzerInjectionPoint(6);
function f5() {
FuzzerInjectionPoint(7);
    v0.length >>= 65537;
FuzzerInjectionPoint(8);
    return f5;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
v4.valueOf = f5;
FuzzerInjectionPoint(11);
v0.includes(v3, v4);
FuzzerInjectionPoint(12);