
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f15() {
FuzzerInjectionPoint(2);
    Math.sin(-9007199254740991);
FuzzerInjectionPoint(3);
    return arguments;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
f15();
FuzzerInjectionPoint(6);
f15();
FuzzerInjectionPoint(7);
%OptimizeMaglevOnNextCall(f15);
FuzzerInjectionPoint(8);
f15();
FuzzerInjectionPoint(9);
const v27 = new Float32Array(4096);
FuzzerInjectionPoint(10);
const v29 = { 3735770665: -663532.7850352083, ...v27 };
FuzzerInjectionPoint(11);
const v30 = { ...v29 };
FuzzerInjectionPoint(12);