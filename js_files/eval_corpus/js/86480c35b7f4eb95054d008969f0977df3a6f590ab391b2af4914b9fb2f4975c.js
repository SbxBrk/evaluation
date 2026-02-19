
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint16Array(1174);
FuzzerInjectionPoint(2);
function f3(a4, a5, a6) {
FuzzerInjectionPoint(3);
    let v8 = 268435440 / 268435440;
FuzzerInjectionPoint(4);
    v8--;
FuzzerInjectionPoint(5);
    v2[-v8];
FuzzerInjectionPoint(6);
    return v8;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
for (const v13 of "async") {
FuzzerInjectionPoint(9);
    f3();
FuzzerInjectionPoint(10);
    %OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);