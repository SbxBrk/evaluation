
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function f1() {
FuzzerInjectionPoint(3);
        return f1;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    function f4(a5) {
FuzzerInjectionPoint(6);
        return { __proto__: f1, b: a5 };
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    f4(0.0);
FuzzerInjectionPoint(9);
    f4(Infinity);
FuzzerInjectionPoint(10);
    return f0;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
const v9 = f0();
FuzzerInjectionPoint(13);
const v10 = f0();
FuzzerInjectionPoint(14);
%OptimizeMaglevOnNextCall(v9);
FuzzerInjectionPoint(15);
v10();
FuzzerInjectionPoint(16);