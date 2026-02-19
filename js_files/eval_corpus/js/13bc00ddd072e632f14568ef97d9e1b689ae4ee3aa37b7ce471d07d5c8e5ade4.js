
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
function f2(a3) {
FuzzerInjectionPoint(4);
    for (let [i6, i7] = (() => {
FuzzerInjectionPoint(5);
            10 - 10;
FuzzerInjectionPoint(6);
            return [12400, 10];
FuzzerInjectionPoint(7);
        })();

        i6 < i7;

        ) {
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    if (!a3) {
FuzzerInjectionPoint(12);
        f2(C1);
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    return a3;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f2();
FuzzerInjectionPoint(17);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(18);
f2(C1);