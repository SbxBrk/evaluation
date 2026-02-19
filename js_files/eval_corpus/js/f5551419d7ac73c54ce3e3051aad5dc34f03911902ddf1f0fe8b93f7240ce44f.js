
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
[];
FuzzerInjectionPoint(2);
const v3 = new Uint32Array(3127);
FuzzerInjectionPoint(3);
function f5() {
FuzzerInjectionPoint(4);
    return v3;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
let v6 = undefined;
FuzzerInjectionPoint(7);
[v6,f5,...BigInt64Array] = f5();
FuzzerInjectionPoint(8);