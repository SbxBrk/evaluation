
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
[3.0];
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    Int8Array[3];
FuzzerInjectionPoint(4);
    ("minor").codePointAt("minor");
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f1();
FuzzerInjectionPoint(7);
f1();
FuzzerInjectionPoint(8);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(9);
f1();
FuzzerInjectionPoint(10);