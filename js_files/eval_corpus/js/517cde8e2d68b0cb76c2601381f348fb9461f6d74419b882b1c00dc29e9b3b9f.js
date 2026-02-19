
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    ([11,-46062,11,8402])[3701];
FuzzerInjectionPoint(3);
    a = Int32Array;
FuzzerInjectionPoint(4);
    let v6 = arguments;
FuzzerInjectionPoint(5);
    v6 >>>= v6;
FuzzerInjectionPoint(6);
    return 3701;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f1();
FuzzerInjectionPoint(9);
f1();
FuzzerInjectionPoint(10);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(11);
f1();
FuzzerInjectionPoint(12);