
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Float32Array(Float32Array, Float32Array, Float32Array);
FuzzerInjectionPoint(2);
let v2;
FuzzerInjectionPoint(3);
try { v2 = v1.entries(); } catch (e) {}
FuzzerInjectionPoint(4);
function f3() {
FuzzerInjectionPoint(5);
    function f4(a5, a6) {
FuzzerInjectionPoint(6);
        v2.BYTES_PER_ELEMENT = a5;
FuzzerInjectionPoint(7);
        return arguments;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    f4();
FuzzerInjectionPoint(10);
    return f4;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f3();
FuzzerInjectionPoint(13);
f3();
FuzzerInjectionPoint(14);
%OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(15);
f3();
FuzzerInjectionPoint(16);