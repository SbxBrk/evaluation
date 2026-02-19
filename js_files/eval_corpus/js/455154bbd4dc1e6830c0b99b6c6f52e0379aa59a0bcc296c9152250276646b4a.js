
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    for (let v2 = 0; v2 < 5; v2++) {
FuzzerInjectionPoint(3);
        function f3(a4, a5, a6) {
FuzzerInjectionPoint(4);
            const v8 = Array();
FuzzerInjectionPoint(5);
            v8.at(v8);
FuzzerInjectionPoint(6);
            (["e"]).filter(Array);
FuzzerInjectionPoint(7);
            return f3;
FuzzerInjectionPoint(8);
        }
FuzzerInjectionPoint(9);
        f3(f3, f0, f0);
FuzzerInjectionPoint(10);
        %OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    return a1;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f0(f0);
FuzzerInjectionPoint(15);