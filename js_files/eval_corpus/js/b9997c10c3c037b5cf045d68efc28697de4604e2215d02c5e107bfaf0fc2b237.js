
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v1 = f0.toLocaleString();
FuzzerInjectionPoint(3);
    const v2 = /t/ug;
FuzzerInjectionPoint(4);
    ({}).__defineGetter__;
FuzzerInjectionPoint(5);
    v1.replace(v2, /xyz{1,}^xxx$/vgy);
FuzzerInjectionPoint(6);
    return f0;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f0();
FuzzerInjectionPoint(9);