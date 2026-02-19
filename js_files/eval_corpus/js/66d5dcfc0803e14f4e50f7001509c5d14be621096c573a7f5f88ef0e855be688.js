
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v1 = f0.toLocaleString(f0);
FuzzerInjectionPoint(3);
    v1.replace(/Q0k/ug, /xyz{1,}^xxx$/vgy);
FuzzerInjectionPoint(4);
    return v1;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f0();
FuzzerInjectionPoint(7);