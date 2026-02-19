
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    for (let v1 = 0; v1 < 5; v1++) {
FuzzerInjectionPoint(3);
        const v3 = v1 >= (v1 << v1);
FuzzerInjectionPoint(4);
        const t3 = "5vs9K";
FuzzerInjectionPoint(5);
        t3[3] = "5vs9K";
FuzzerInjectionPoint(6);
        v3 || v3;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    return f0;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const t9 = f0();
FuzzerInjectionPoint(11);
t9();
FuzzerInjectionPoint(12);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(13);
f0();
FuzzerInjectionPoint(14);