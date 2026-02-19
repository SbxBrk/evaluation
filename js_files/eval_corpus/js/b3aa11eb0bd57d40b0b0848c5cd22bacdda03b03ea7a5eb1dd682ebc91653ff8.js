
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 9007199254740992;
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    v0--;
FuzzerInjectionPoint(4);
    try { __proto__.constructor(); } catch (e) {}
FuzzerInjectionPoint(5);
    -(undefined >>> undefined);
FuzzerInjectionPoint(6);
    __proto__?.constructor;
FuzzerInjectionPoint(7);
    function f9(a10, a11, a12) {
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    f9.d = f9;
FuzzerInjectionPoint(10);
    return f1;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f1();
FuzzerInjectionPoint(13);
f1();
FuzzerInjectionPoint(14);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(15);
f1();
FuzzerInjectionPoint(16);