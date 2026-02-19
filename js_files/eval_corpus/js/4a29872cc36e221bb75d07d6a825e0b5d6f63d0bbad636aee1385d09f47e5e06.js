
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = [1073741825,16,44145,-12393,70698467,6,64,-4096];
FuzzerInjectionPoint(2);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(3);
    for (let v6 = 0; v6 < 5; v6++) {
FuzzerInjectionPoint(4);
        v0 **= v6;
FuzzerInjectionPoint(5);
        const v7 = ("55855").repeat();
FuzzerInjectionPoint(6);
        const v8 = v7.slice(v7);
FuzzerInjectionPoint(7);
        function f9() {
FuzzerInjectionPoint(8);
            return v8;
FuzzerInjectionPoint(9);
        }
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    return v0;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
const v10 = f2();
FuzzerInjectionPoint(14);
f2();
FuzzerInjectionPoint(15);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(16);
f2(f2, v10, f2);
FuzzerInjectionPoint(17);