
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    const v2 = [9007199254740990,-9007199254740990,256];
FuzzerInjectionPoint(3);
    try { v2.some(); } catch (e) {}
FuzzerInjectionPoint(4);
    for (let i6 = 0, i7 = 10; i6 < i7; i6++, i7--) {
FuzzerInjectionPoint(5);
        i7--;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    return f0;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v16 = f0(f0);
FuzzerInjectionPoint(10);
f0(f0);
FuzzerInjectionPoint(11);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(12);
f0(v16);
FuzzerInjectionPoint(13);