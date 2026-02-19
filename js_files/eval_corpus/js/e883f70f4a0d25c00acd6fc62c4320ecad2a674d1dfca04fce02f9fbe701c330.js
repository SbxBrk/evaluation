
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {
FuzzerInjectionPoint(2);
    const v4 = ("string").__proto__;
FuzzerInjectionPoint(3);
    v4.fontcolor("string", a3);
FuzzerInjectionPoint(4);
    "string" + v4;
FuzzerInjectionPoint(5);
    return a2;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v7 = f1("string", f1);
FuzzerInjectionPoint(8);
f1(v7, v7);
FuzzerInjectionPoint(9);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(10);
f1();
FuzzerInjectionPoint(11);