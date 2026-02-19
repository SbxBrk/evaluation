
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
/\P{Any}/mudsiy;
FuzzerInjectionPoint(2);
function f15() {
FuzzerInjectionPoint(3);
    const v18 = new Uint8ClampedArray(1450);
FuzzerInjectionPoint(4);
    v18[643] = v18;
FuzzerInjectionPoint(5);
    const v20 = new Uint8ClampedArray(Float32Array);
FuzzerInjectionPoint(6);
    v20[2];
FuzzerInjectionPoint(7);
    const v23 = new Uint8ClampedArray(1);
FuzzerInjectionPoint(8);
    v23[0] = v23;
FuzzerInjectionPoint(9);
    return BigUint64Array;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f15();
FuzzerInjectionPoint(12);
f15();
FuzzerInjectionPoint(13);
%OptimizeMaglevOnNextCall(f15);
FuzzerInjectionPoint(14);
f15();
FuzzerInjectionPoint(15);