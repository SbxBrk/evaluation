
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v3;
FuzzerInjectionPoint(2);
try { v3 = ("utA").codePointAt(); } catch (e) {}
FuzzerInjectionPoint(3);
function f4(a5, a6, a7) {
FuzzerInjectionPoint(4);
    const v9 = !(!v3);
FuzzerInjectionPoint(5);
    v9 || v9;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f4();
FuzzerInjectionPoint(8);
f4();
FuzzerInjectionPoint(9);
%OptimizeMaglevOnNextCall(f4);
FuzzerInjectionPoint(10);
f4();
FuzzerInjectionPoint(11);