
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    const v3 = { a: 257, a: -163530867 };
FuzzerInjectionPoint(3);
    const v4 = v3.constructor;
FuzzerInjectionPoint(4);
    v4.preventExtensions(v3);
FuzzerInjectionPoint(5);
    v4.seal(v3).a;
FuzzerInjectionPoint(6);
    return -163530867;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f1();
FuzzerInjectionPoint(9);
f1();
FuzzerInjectionPoint(10);
const v12 = { a: -4294967295, a: -163530867 };
FuzzerInjectionPoint(11);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(12);
f1();
FuzzerInjectionPoint(13);