
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-1000.0,-1000000.0,-4.0,0.47052063170567415,-1e-15,1.2203579096521845e+308,NaN,-5.0,0.009619887713628317,-2.2250738585072014e-308];
FuzzerInjectionPoint(2);
const v1 = `
FuzzerInjectionPoint(3);
    /a(?:b)xa\ud808\udf45*/musy;
FuzzerInjectionPoint(4);
`;
FuzzerInjectionPoint(5);
const v3 = { type: v1 };
FuzzerInjectionPoint(6);
v3.toJSON = v0;
FuzzerInjectionPoint(7);
JSON.parse(JSON.stringify(v3));
FuzzerInjectionPoint(8);