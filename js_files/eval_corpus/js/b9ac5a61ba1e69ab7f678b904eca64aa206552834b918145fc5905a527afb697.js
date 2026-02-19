
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Int32Array(434);
FuzzerInjectionPoint(2);
v3.toJSON = 434;
FuzzerInjectionPoint(3);
const v4 = [256,256,v3];
FuzzerInjectionPoint(4);
const v5 = `
FuzzerInjectionPoint(5);
    /a(?:b)xa\ud808\udf45*/musy;
FuzzerInjectionPoint(6);
`;
FuzzerInjectionPoint(7);
function f7(a8) {
FuzzerInjectionPoint(8);
    return v4;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v9 = { type: v5 };
FuzzerInjectionPoint(11);
v9.toJSON = v4;
FuzzerInjectionPoint(12);
JSON.parse(JSON.stringify(v9), f7);
FuzzerInjectionPoint(13);