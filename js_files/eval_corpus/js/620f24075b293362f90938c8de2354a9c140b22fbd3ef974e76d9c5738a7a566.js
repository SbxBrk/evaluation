
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1;
FuzzerInjectionPoint(2);
try { v1 = Int32Array.join(Int32Array, Int32Array); } catch (e) {}
FuzzerInjectionPoint(3);
function f3() {
FuzzerInjectionPoint(4);
    const v4 = 4n <= 4n;
FuzzerInjectionPoint(5);
    try {
FuzzerInjectionPoint(6);
        f3();
FuzzerInjectionPoint(7);
    } catch(e6) {
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    const v7 = v4 && v1;
FuzzerInjectionPoint(10);
    v7 ?? v7;
FuzzerInjectionPoint(11);
    return v7;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f3();
FuzzerInjectionPoint(14);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(15);
f3();
FuzzerInjectionPoint(16);