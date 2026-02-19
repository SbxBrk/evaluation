
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 12;
FuzzerInjectionPoint(2);
v0++;
FuzzerInjectionPoint(3);
function f4(a5, a6, a7) {
FuzzerInjectionPoint(4);
    const v11 = Math.sign(887817.6743419173 ^ Int32Array);
FuzzerInjectionPoint(5);
    const v13 = (v11 - v11) % v0;
FuzzerInjectionPoint(6);
    class C14 {

    }
FuzzerInjectionPoint(8);
    function f15(a16, a17, a18) {
FuzzerInjectionPoint(9);
        return Map;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    f15(Map, v13);
FuzzerInjectionPoint(12);
    return v0;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f4(v0, Int32Array, f4());
FuzzerInjectionPoint(15);
%OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(16);
f4();