
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-65331];
FuzzerInjectionPoint(2);
const v1 = [-1000000000000.0,1e-15,0.3663333027272164,-5.0];
FuzzerInjectionPoint(3);
let v2;
FuzzerInjectionPoint(4);
try { v2 = v1.findIndex(); } catch (e) {}
FuzzerInjectionPoint(5);
const v4 = [-15,65536,-9223372036854775808];
FuzzerInjectionPoint(6);
function f5() {
FuzzerInjectionPoint(7);
    v0.length >>= 12;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
v4.valueOf = f5;
FuzzerInjectionPoint(10);
v0.includes(v2, v4);
FuzzerInjectionPoint(11);