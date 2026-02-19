
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = %WasmArray();
FuzzerInjectionPoint(2);
try { JSON.parse(v0); } catch (e) {}
FuzzerInjectionPoint(3);
function f4() {
FuzzerInjectionPoint(4);
    function f5(a6) {
FuzzerInjectionPoint(5);
        return a6;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    Array(f5.length)[1073741823];
FuzzerInjectionPoint(8);
    return f4;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f4();
FuzzerInjectionPoint(11);
f4();
FuzzerInjectionPoint(12);
%OptimizeMaglevOnNextCall(f4);
FuzzerInjectionPoint(13);
f4();
FuzzerInjectionPoint(14);