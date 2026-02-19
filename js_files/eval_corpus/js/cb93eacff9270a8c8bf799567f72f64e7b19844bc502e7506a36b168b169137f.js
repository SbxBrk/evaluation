
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v2 = f0 === "object";
FuzzerInjectionPoint(5);
const v5 = { a: v2 };
FuzzerInjectionPoint(6);
function f6() {
FuzzerInjectionPoint(7);
    const v9 = String.fromCodePoint(65536);
FuzzerInjectionPoint(8);
    const v12 = Array(17601);
FuzzerInjectionPoint(9);
    v12[13546] = v5;
FuzzerInjectionPoint(10);
    v12[8697] = v9;
FuzzerInjectionPoint(11);
    JSON.stringify(v12);
FuzzerInjectionPoint(12);
    return 3;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
JSON.parse(3, f6);
FuzzerInjectionPoint(15);