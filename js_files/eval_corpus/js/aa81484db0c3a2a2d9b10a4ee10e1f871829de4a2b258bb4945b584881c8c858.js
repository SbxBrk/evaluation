
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v6 = Array(43280);
FuzzerInjectionPoint(3);
    const v7 = { __proto__: v6 };
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
f0();
FuzzerInjectionPoint(6);
f0.call();
FuzzerInjectionPoint(7);
f0();
FuzzerInjectionPoint(8);
f0();
FuzzerInjectionPoint(9);
gc("async");
FuzzerInjectionPoint(10);