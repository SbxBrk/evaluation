
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3) {
FuzzerInjectionPoint(2);
    return 9223372036854775807n || a3;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
Object.defineProperty(Uint8ClampedArray, Symbol.toPrimitive, { configurable: true, enumerable: true, value: f2 });
FuzzerInjectionPoint(5);
const v8 = `
FuzzerInjectionPoint(6);
    /a(?:b)xa\ud808\udf45*/musy;
FuzzerInjectionPoint(7);
`;
FuzzerInjectionPoint(8);
const t7 = (6).constructor;
FuzzerInjectionPoint(9);
const v11 = new t7(Uint8ClampedArray);
FuzzerInjectionPoint(10);
JSON.stringify({ type: v8, b: v11 });
FuzzerInjectionPoint(11);