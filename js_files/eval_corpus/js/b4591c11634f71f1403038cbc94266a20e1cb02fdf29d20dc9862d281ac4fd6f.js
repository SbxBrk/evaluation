
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Float64Array();
FuzzerInjectionPoint(2);
function f3(a4, a5) {
FuzzerInjectionPoint(3);
    for (let v6 = 0; v6 < 5; v6++) {
FuzzerInjectionPoint(4);
        function f7(a8, a9, a10) {
FuzzerInjectionPoint(5);
            return { 8: v2 };
FuzzerInjectionPoint(6);
        }
FuzzerInjectionPoint(7);
        const v12 = f7(f3, a5, a5);
FuzzerInjectionPoint(8);
        f7(-65535, f7(a4, f7, a5), v12);
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    return a5;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f3(f3(Float64Array, -65535), v2);
FuzzerInjectionPoint(13);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(14);
f3();
FuzzerInjectionPoint(15);