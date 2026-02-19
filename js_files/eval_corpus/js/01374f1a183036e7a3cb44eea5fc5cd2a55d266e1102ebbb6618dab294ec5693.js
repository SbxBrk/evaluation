
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new ArrayBuffer(2144, { maxByteLength: 2144 });
FuzzerInjectionPoint(2);
function f6(a7, a8, a9) {
FuzzerInjectionPoint(3);
    return a8;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
Reflect.construct(DataView, [v4], f6);
FuzzerInjectionPoint(6);