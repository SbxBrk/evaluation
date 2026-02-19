
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = `
FuzzerInjectionPoint(2);
    7.92415408289618 + 7.92415408289618;
FuzzerInjectionPoint(3);
    new Date(v1);
FuzzerInjectionPoint(4);
    /a(?:b)xa\ud808\udf45*/musy;
FuzzerInjectionPoint(5);
`;
FuzzerInjectionPoint(6);
eval(v1);
FuzzerInjectionPoint(7);