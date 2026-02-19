
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 2;
FuzzerInjectionPoint(2);
function f2(a3, a4) {
FuzzerInjectionPoint(3);
    for (let v6 = 0; v6 < 5; v6++) {
FuzzerInjectionPoint(4);
        function f8() {
FuzzerInjectionPoint(5);
            return a4;
FuzzerInjectionPoint(6);
        }
FuzzerInjectionPoint(7);
        const v9 = "p" + "p";
FuzzerInjectionPoint(8);
        ("-3").slice(v6);
FuzzerInjectionPoint(9);
        v0 |= v6;
FuzzerInjectionPoint(10);
        constructor[v9] = v6;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    return constructor;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f2();
FuzzerInjectionPoint(15);
const v12 = f2();
FuzzerInjectionPoint(16);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(17);
f2(f2, v12);
FuzzerInjectionPoint(18);