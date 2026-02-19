
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint16Array();
FuzzerInjectionPoint(2);
function f4() {
FuzzerInjectionPoint(3);
    return f4;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
function f5(a6) {
FuzzerInjectionPoint(6);
    return {};
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f4.toString = f5;
FuzzerInjectionPoint(9);
function f9() {
FuzzerInjectionPoint(10);
    return v2.fill(4, 1917, f4);
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
Uint32Array.toString = f9;
FuzzerInjectionPoint(13);
const v13 = new Int8Array(156);
FuzzerInjectionPoint(14);
const v14 = v13[32];
FuzzerInjectionPoint(15);
try { v14.toString(Uint32Array); } catch (e) {}
FuzzerInjectionPoint(16);