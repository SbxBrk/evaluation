
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    const v2 = /Xn/mdvg;
FuzzerInjectionPoint(3);
    const t1 = ("function").constructor;
FuzzerInjectionPoint(4);
    t1(f1).match(v2);
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f1();
FuzzerInjectionPoint(7);