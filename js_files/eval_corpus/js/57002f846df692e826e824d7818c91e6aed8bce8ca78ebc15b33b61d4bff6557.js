
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Int32Array(434);
FuzzerInjectionPoint(2);
const v4 = [256,256,v3];
FuzzerInjectionPoint(3);
const v5 = `
FuzzerInjectionPoint(4);
    /a(?:b)xa\ud808\udf45*/musy;
FuzzerInjectionPoint(5);
`;
FuzzerInjectionPoint(6);
function f7(a8) {
FuzzerInjectionPoint(7);
    return 434;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v9 = { type: v5 };
FuzzerInjectionPoint(10);
v9.toJSON = v4;
FuzzerInjectionPoint(11);
JSON.parse(JSON.stringify(v9), f7);
FuzzerInjectionPoint(12);