
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function f1(a2) {
FuzzerInjectionPoint(4);
    for (let v3 = 0; v3 < 5; v3++) {
FuzzerInjectionPoint(5);
        class C5 {

        }
FuzzerInjectionPoint(7);
        const t6 = Array(122);
FuzzerInjectionPoint(8);
        t6[109] = C0;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    return f1;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f1();
FuzzerInjectionPoint(13);
f1();
FuzzerInjectionPoint(14);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(15);
f1();