
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    for (let v2 = 0; v2 < 5; v2++) {
FuzzerInjectionPoint(3);
        v2 + v2;
FuzzerInjectionPoint(4);
        const v4 = v2 - v2;
FuzzerInjectionPoint(5);
        const v6 = v2 != (v4 << v4);
FuzzerInjectionPoint(6);
        const v8 = { 8: 2745, ..."5vs9K" };
FuzzerInjectionPoint(7);
        v6 || v6;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    return f1;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f1();
FuzzerInjectionPoint(12);
f1();
FuzzerInjectionPoint(13);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(14);
f1();
FuzzerInjectionPoint(15);