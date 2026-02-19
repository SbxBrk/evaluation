
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = Symbol.dispose;
FuzzerInjectionPoint(2);
const v3 = {

    [v1]() {
FuzzerInjectionPoint(4);
    },

};
FuzzerInjectionPoint(6);
const v6 = new SharedArrayBuffer();
FuzzerInjectionPoint(7);
const v7 = [SharedArrayBuffer,SharedArrayBuffer];
FuzzerInjectionPoint(8);
const v8 = `
FuzzerInjectionPoint(9);
    /a(?:b)xa\ud808\udf45*/musy;
FuzzerInjectionPoint(10);
`;
FuzzerInjectionPoint(11);
JSON.parse(JSON.stringify({ arguments: v6, maxByteLength: 1073741824, type: v8, execution: v7 }));