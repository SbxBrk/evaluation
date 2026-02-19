
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {
FuzzerInjectionPoint(2);
    "" + ("0").__proto__;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v7 = f1();
FuzzerInjectionPoint(5);
const v8 = f1("0", v7);
FuzzerInjectionPoint(6);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(7);
f1(v8, v7);
FuzzerInjectionPoint(8);