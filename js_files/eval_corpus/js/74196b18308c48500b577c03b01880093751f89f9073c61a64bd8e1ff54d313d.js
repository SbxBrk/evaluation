
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    a2.prototype = "eTr";
FuzzerInjectionPoint(3);
    const v3 = { __proto__: a2 };
FuzzerInjectionPoint(4);
    return a2;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f1(f1);
FuzzerInjectionPoint(7);