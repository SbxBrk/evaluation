
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v1 = [536870912,4];
FuzzerInjectionPoint(3);
    let v2 = 0;
FuzzerInjectionPoint(4);
    try { v1(f0, f0); } catch (e) {}
FuzzerInjectionPoint(5);
    while (v2) {
FuzzerInjectionPoint(6);
        for (let i = 0; i < 5; i++) {
FuzzerInjectionPoint(7);
        }
FuzzerInjectionPoint(8);
        v2++;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    return v2;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f0();
FuzzerInjectionPoint(13);
f0();
FuzzerInjectionPoint(14);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(15);
f0();
FuzzerInjectionPoint(16);