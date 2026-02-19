
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    for (let v6 = 0; v6 < 5; v6++) {
FuzzerInjectionPoint(3);
    }
FuzzerInjectionPoint(4);
    return -1.2779929018738693e+308 >= Math.fround(a4);
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v9 = f1(f1, f1, -1.2779929018738693e+308);
FuzzerInjectionPoint(7);
const v10 = f1(f1, v9, -1.2779929018738693e+308);
FuzzerInjectionPoint(8);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(9);
f1(v9, v10, v9);
FuzzerInjectionPoint(10);