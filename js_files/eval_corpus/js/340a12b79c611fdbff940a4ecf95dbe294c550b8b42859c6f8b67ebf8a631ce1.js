
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-1000000.0,0.014234501761067442,111.85240990318448,NaN,1000.0,0.8015664788631287,3.0,1.0,-3.8206199326475705];
FuzzerInjectionPoint(2);
const v1 = `
FuzzerInjectionPoint(3);
    /a(?:b)xa\ud808\udf45*/musy;
FuzzerInjectionPoint(4);
`;
FuzzerInjectionPoint(5);
JSON.parse(JSON.stringify({ type: v1, arguments: v0 }));
FuzzerInjectionPoint(6);