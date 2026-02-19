
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function f1() {
FuzzerInjectionPoint(3);
        return f0;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    function f4(a5) {
FuzzerInjectionPoint(6);
        const v6 = { __proto__: f1, b: a5 };
FuzzerInjectionPoint(7);
        return f1;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    f4(0.0);
FuzzerInjectionPoint(10);
    f4(Infinity);
FuzzerInjectionPoint(11);
    return f0;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f0();
FuzzerInjectionPoint(14);
const v10 = f0();
FuzzerInjectionPoint(15);
const v11 = f0();
FuzzerInjectionPoint(16);
%OptimizeMaglevOnNextCall(v10);
FuzzerInjectionPoint(17);
v11();
FuzzerInjectionPoint(18);