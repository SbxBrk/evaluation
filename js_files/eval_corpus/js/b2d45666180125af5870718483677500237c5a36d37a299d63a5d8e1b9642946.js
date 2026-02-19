
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Uint16Array(3);
FuzzerInjectionPoint(2);
function f4(a5, a6, a7) {
FuzzerInjectionPoint(3);
    for (const v8 of v3) {
FuzzerInjectionPoint(4);
        a7 - v8;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    return a6;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
let v10;
FuzzerInjectionPoint(9);
try { v10 = f4(4294967296n, 4294967296n, 4294967296n); } catch (e) {}
FuzzerInjectionPoint(10);
const v11 = f4();
FuzzerInjectionPoint(11);
%OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(12);
f4(v11, f4, v10);
FuzzerInjectionPoint(13);