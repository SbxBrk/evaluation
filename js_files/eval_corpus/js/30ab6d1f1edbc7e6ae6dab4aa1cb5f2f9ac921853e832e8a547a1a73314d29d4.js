
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = [BigInt64Array,BigInt64Array,[512,512],512];
FuzzerInjectionPoint(2);
function f4() {
FuzzerInjectionPoint(3);
    const v6 = new Float32Array(v3);
FuzzerInjectionPoint(4);
    v6.toSorted();
FuzzerInjectionPoint(5);
    return v6;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f4.apply(512, v3);
FuzzerInjectionPoint(8);