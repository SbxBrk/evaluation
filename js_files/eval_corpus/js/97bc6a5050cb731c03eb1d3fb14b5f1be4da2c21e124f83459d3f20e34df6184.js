
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = Uint8ClampedArray !== undefined;
FuzzerInjectionPoint(2);
const v5 = { a: v4 };
FuzzerInjectionPoint(3);
function f6() {
FuzzerInjectionPoint(4);
    const v9 = String.fromCodePoint(65536);
FuzzerInjectionPoint(5);
    const v12 = Array(17601);
FuzzerInjectionPoint(6);
    v12[13546] = v5;
FuzzerInjectionPoint(7);
    v12[8697] = v9;
FuzzerInjectionPoint(8);
    JSON.stringify(v12);
FuzzerInjectionPoint(9);
    return 3;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
JSON.parse(3, f6);
FuzzerInjectionPoint(12);