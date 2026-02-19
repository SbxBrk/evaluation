
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    const v3 = { a: 257, a: -163530867 };
FuzzerInjectionPoint(3);
    v3.constructor.seal(v3);
FuzzerInjectionPoint(4);
    v3.a;
FuzzerInjectionPoint(5);
    return 257;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f1();
FuzzerInjectionPoint(8);
f1();
FuzzerInjectionPoint(9);
const v11 = { a: -4294967295, a: -163530867 };
FuzzerInjectionPoint(10);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(11);
f1();
FuzzerInjectionPoint(12);