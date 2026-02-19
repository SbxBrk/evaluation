
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    const v2 = /Xn/mdvg;
FuzzerInjectionPoint(3);
    const v3 = ("function").constructor;
FuzzerInjectionPoint(4);
    v3(f1).match(v2);
FuzzerInjectionPoint(5);
    return v3;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f1.apply("function", f1, f1, f1);
FuzzerInjectionPoint(8);
f1();
FuzzerInjectionPoint(9);