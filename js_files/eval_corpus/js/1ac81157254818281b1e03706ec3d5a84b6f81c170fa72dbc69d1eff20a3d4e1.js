
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v2 = "string";
FuzzerInjectionPoint(2);
function f3(a4, a5) {
FuzzerInjectionPoint(3);
    v2 + ("0").__proto__;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
f3();
FuzzerInjectionPoint(6);
f3();
FuzzerInjectionPoint(7);
v2 >>= Map;
FuzzerInjectionPoint(8);
%OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(9);
f3();
FuzzerInjectionPoint(10);