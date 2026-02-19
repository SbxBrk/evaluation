
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v2 = `
FuzzerInjectionPoint(5);
    /a(?:b)xa\ud808\udf45*/musy;
FuzzerInjectionPoint(6);
`;
FuzzerInjectionPoint(7);
const t6 = (6).constructor;
FuzzerInjectionPoint(8);
const v5 = new t6();
FuzzerInjectionPoint(9);
v5.valueOf = f0;
FuzzerInjectionPoint(10);
JSON.stringify({ type: v2, b: v5 });
FuzzerInjectionPoint(11);