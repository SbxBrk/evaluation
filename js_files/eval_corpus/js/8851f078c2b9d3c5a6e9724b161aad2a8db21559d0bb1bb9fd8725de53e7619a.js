
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [10,0,536870887,16,10000,65535];
FuzzerInjectionPoint(2);
const v1 = `
FuzzerInjectionPoint(3);
    /a(?:b)xa\ud808\udf45*/musy;
FuzzerInjectionPoint(4);
`;
FuzzerInjectionPoint(5);
function f3(a4) {
FuzzerInjectionPoint(6);
    return a4;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
JSON.parse(JSON.stringify({ type: v1, execution: v0 }), f3);
FuzzerInjectionPoint(9);