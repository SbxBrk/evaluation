
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = `
FuzzerInjectionPoint(2);
    /a(?:b)xa\ud808\udf45*/musy;
FuzzerInjectionPoint(3);
`;
FuzzerInjectionPoint(4);
const v4 = {

    next() {
FuzzerInjectionPoint(6);
        return 1;
FuzzerInjectionPoint(7);
    },

    type: v1,

};
FuzzerInjectionPoint(10);
v4.toJSON = 1;
FuzzerInjectionPoint(11);
JSON.parse(JSON.stringify(v4));