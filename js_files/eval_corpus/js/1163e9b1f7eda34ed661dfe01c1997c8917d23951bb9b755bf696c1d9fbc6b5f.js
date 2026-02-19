
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Uint8Array(4096);
FuzzerInjectionPoint(2);
function f4(a5) {
FuzzerInjectionPoint(3);
    for (let i7 = 127, i8 = 10; i8; i7++, i8--) {
FuzzerInjectionPoint(4);
        v3[622] %= i7;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    return a5;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const t7 = f4(f4);
FuzzerInjectionPoint(9);
t7();
FuzzerInjectionPoint(10);
%OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(11);
f4(Uint8Array);
FuzzerInjectionPoint(12);