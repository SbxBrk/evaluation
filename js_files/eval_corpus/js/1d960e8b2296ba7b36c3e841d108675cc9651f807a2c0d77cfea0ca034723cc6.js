
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1;
FuzzerInjectionPoint(2);
try { v1 = undefined(); } catch (e) {}
FuzzerInjectionPoint(3);
function f3(a4, a5, a6) {
FuzzerInjectionPoint(4);
    function f8(a9, a10, a11) {
FuzzerInjectionPoint(5);
        (-1.4167784581618498e+308 < a9) && v1;
FuzzerInjectionPoint(6);
        return f8;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    f8(4);
FuzzerInjectionPoint(9);
    %OptimizeFunctionOnNextCall(f8);
FuzzerInjectionPoint(10);
    return -1.4167784581618498e+308;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f3(v1, undefined, v1);
FuzzerInjectionPoint(13);
f3();
FuzzerInjectionPoint(14);
f3();
FuzzerInjectionPoint(15);