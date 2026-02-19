
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4) {
FuzzerInjectionPoint(2);
    const v5 = ("0").__proto__;
FuzzerInjectionPoint(3);
    v5.charCodeAt(a4, v5, v5, "0", "0");
FuzzerInjectionPoint(4);
    "string" + v5;
FuzzerInjectionPoint(5);
    return f2;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f2("string", f2);
FuzzerInjectionPoint(8);
f2("0", "0");
FuzzerInjectionPoint(9);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(10);
f2();
FuzzerInjectionPoint(11);