
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v1 = `
FuzzerInjectionPoint(5);
    /a(?:b)xa\ud808\udf45*/musy;
FuzzerInjectionPoint(6);
`;
FuzzerInjectionPoint(7);
const v3 = v1.constructor;
FuzzerInjectionPoint(8);
const v4 = new v3(v3);
FuzzerInjectionPoint(9);
v4.toString = f0;
FuzzerInjectionPoint(10);
JSON.stringify({ type: v1, b: v4 });
FuzzerInjectionPoint(11);