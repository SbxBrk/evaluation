
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    try {
FuzzerInjectionPoint(3);
        BigInt64Array.with();
FuzzerInjectionPoint(4);
        "p" + 1579;
FuzzerInjectionPoint(5);
    } catch(e6) {
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    return f1;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f1();
FuzzerInjectionPoint(10);
const v8 = f1();
FuzzerInjectionPoint(11);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(12);
v8();
FuzzerInjectionPoint(13);