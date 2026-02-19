
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    let v2 = 0;
FuzzerInjectionPoint(3);
    while ((() => {
FuzzerInjectionPoint(4);
            const v4 = v2 < 9;
FuzzerInjectionPoint(5);
            !v4;
FuzzerInjectionPoint(6);
            return v4;
FuzzerInjectionPoint(7);
        })()) {
FuzzerInjectionPoint(8);
        v2++;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    return (typeof v2 === "string") / 257;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f1();
FuzzerInjectionPoint(13);
%PrepareFunctionForOptimization(f1);
FuzzerInjectionPoint(14);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(15);
f1();
FuzzerInjectionPoint(16);