
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function f1() {
FuzzerInjectionPoint(3);
        ("p")[0];
FuzzerInjectionPoint(4);
        return "p";
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    const v4 = f1();
FuzzerInjectionPoint(7);
    f1();
FuzzerInjectionPoint(8);
    return v4;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v6 = f0.prototype;
FuzzerInjectionPoint(11);
v6.constructor(v6, f0, f0, v6);
FuzzerInjectionPoint(12);
f0();
FuzzerInjectionPoint(13);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(14);
f0();
FuzzerInjectionPoint(15);