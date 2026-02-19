
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
257 << 257;
FuzzerInjectionPoint(2);
[-1000000.0];
FuzzerInjectionPoint(3);
const v7 = {};
FuzzerInjectionPoint(4);
try { v7(Uint32Array); } catch (e) {}
FuzzerInjectionPoint(5);
function f10(a11, a12) {
FuzzerInjectionPoint(6);
    ("undefined").constructor.fromCharCode(a11);
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f10();
FuzzerInjectionPoint(9);
f10();
FuzzerInjectionPoint(10);
Date();
FuzzerInjectionPoint(11);
new Set();
FuzzerInjectionPoint(12);
%OptimizeMaglevOnNextCall(f10);
FuzzerInjectionPoint(13);
f10();
FuzzerInjectionPoint(14);