
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function f1(a2, a3) {
FuzzerInjectionPoint(4);
    for (let [i7, i8] = (() => {
FuzzerInjectionPoint(5);
            0 | 0;
FuzzerInjectionPoint(6);
            return [0, 10];
FuzzerInjectionPoint(7);
        })();

        ~i8, i7 < i8;

        i7++, i8--) {
FuzzerInjectionPoint(10);
        try { C0.m(); } catch (e) {}
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    return a3;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f1(C0, f1);
FuzzerInjectionPoint(15);
f1();
FuzzerInjectionPoint(16);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(17);
f1();