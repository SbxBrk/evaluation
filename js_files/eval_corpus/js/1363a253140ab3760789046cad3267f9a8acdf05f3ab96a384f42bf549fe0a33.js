
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f8(a9) {
FuzzerInjectionPoint(2);
    (9n).__proto__;
FuzzerInjectionPoint(3);
    let v13 = 6;
FuzzerInjectionPoint(4);
    with (11) {
FuzzerInjectionPoint(5);
        v13 -= 13;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    return 11;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f8(f8(7));
FuzzerInjectionPoint(10);
%OptimizeFunctionOnNextCall(f8);
FuzzerInjectionPoint(11);
f8();
FuzzerInjectionPoint(12);