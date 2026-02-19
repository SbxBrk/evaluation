
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {
FuzzerInjectionPoint(2);
    const v4 = ("0").__proto__;
FuzzerInjectionPoint(3);
    const v6 = "" + v4;
FuzzerInjectionPoint(4);
    v6.sup(v4, a3, a3, "0", v6);
FuzzerInjectionPoint(5);
    v6.matchAll();
FuzzerInjectionPoint(6);
    return v6;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const v9 = f1();
FuzzerInjectionPoint(9);
const v10 = f1(v9, v9);
FuzzerInjectionPoint(10);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(11);
f1(v10, v10);
FuzzerInjectionPoint(12);