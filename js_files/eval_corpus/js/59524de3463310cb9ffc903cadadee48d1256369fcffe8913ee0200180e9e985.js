
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v2;
FuzzerInjectionPoint(2);
try { v2 = Uint8Array.from(Uint16Array); } catch (e) {}
FuzzerInjectionPoint(3);
function f3(a4, a5, a6) {
FuzzerInjectionPoint(4);
    [59867,6,-9372];
FuzzerInjectionPoint(5);
    ("boolean").localeCompare("boolean", "boolean", v2);
FuzzerInjectionPoint(6);
    return f3;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f3(Uint16Array, Uint16Array, v2);
FuzzerInjectionPoint(9);
f3(f3, Uint16Array, v2);
FuzzerInjectionPoint(10);
%OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(11);
f3();
FuzzerInjectionPoint(12);