
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    let v3 = BigInt(-1.0);
FuzzerInjectionPoint(3);
    let v4 = 0;
FuzzerInjectionPoint(4);
    while (v4 < 4) {
FuzzerInjectionPoint(5);
        v3 |= v3;
FuzzerInjectionPoint(6);
        v4++;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    return f0;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v8 = f0();
FuzzerInjectionPoint(11);
v8();
FuzzerInjectionPoint(12);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(13);
v8();
FuzzerInjectionPoint(14);