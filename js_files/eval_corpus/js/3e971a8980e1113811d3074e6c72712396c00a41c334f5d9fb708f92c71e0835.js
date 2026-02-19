
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1 = 512;
FuzzerInjectionPoint(2);
v1--;
FuzzerInjectionPoint(3);
const v4 = new BigInt64Array(v1);
FuzzerInjectionPoint(4);
function f5(a6, a7, a8) {
FuzzerInjectionPoint(5);
    const v9 = { ...v4, ...a6 };
FuzzerInjectionPoint(6);
    v9[1073741824] = "14";
FuzzerInjectionPoint(7);
    return v9;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f5(f5());
FuzzerInjectionPoint(10);