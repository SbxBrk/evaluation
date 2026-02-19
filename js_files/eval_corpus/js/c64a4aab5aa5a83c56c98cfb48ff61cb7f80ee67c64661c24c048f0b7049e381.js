
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(2);
    for (let v6 = 0; v6 < 5; v6++) {
FuzzerInjectionPoint(3);
        const t2 = "9";
FuzzerInjectionPoint(4);
        t2.length += v6 **= 1;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    return 1;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f2(1, "9", 1);
FuzzerInjectionPoint(9);
f2();
FuzzerInjectionPoint(10);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(11);
f2(f2, 1, 1);
FuzzerInjectionPoint(12);