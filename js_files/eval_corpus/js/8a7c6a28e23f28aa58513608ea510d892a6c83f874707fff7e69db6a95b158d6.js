
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    const v6 = -40749n >> -40749n;
FuzzerInjectionPoint(3);
    Object.defineProperty(Int8Array, v6, { enumerable: true, value: v6 });
FuzzerInjectionPoint(4);
    return Int8Array;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v7 = f1();
FuzzerInjectionPoint(7);
f1(v7, v7, v7);
FuzzerInjectionPoint(8);