
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = `
FuzzerInjectionPoint(2);
    /E(?:a{5,1000000}){3,1000000}[\xf0\x9f\x92\xa9-\xf4\x8f\xbf\xbf]/gi;
FuzzerInjectionPoint(3);
`;
FuzzerInjectionPoint(4);
v0.toLocaleLowerCase();
FuzzerInjectionPoint(5);