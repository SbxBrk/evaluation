
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = 2 === 2;
FuzzerInjectionPoint(2);
const v2 = `
FuzzerInjectionPoint(3);
    /a(?:b)xa\ud808\udf45*/musy;
FuzzerInjectionPoint(4);
`;
FuzzerInjectionPoint(5);
function f4(a5) {
FuzzerInjectionPoint(6);
    return 2;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
JSON.parse(JSON.stringify({ type: v2, 536870888: v1 }), f4);
FuzzerInjectionPoint(9);