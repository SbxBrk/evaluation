
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = `
FuzzerInjectionPoint(2);
    /a(?:b)xa\ud808\udf45*/musy;
FuzzerInjectionPoint(3);
`;
FuzzerInjectionPoint(4);
const t3 = v0.constructor;
FuzzerInjectionPoint(5);
const v3 = new t3();
FuzzerInjectionPoint(6);
Object.defineProperty(v3, "toJSON", { writable: true, configurable: true, enumerable: true, value: v3 });
FuzzerInjectionPoint(7);
JSON.stringify({ type: v0, b: v3 });
FuzzerInjectionPoint(8);