
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Float32Array([536870887,9223372036854775807,-1,-62483,-9007199254740991,-33305]);
FuzzerInjectionPoint(2);
const v4 = `
FuzzerInjectionPoint(3);
    async function* f5(a6, a7) {
FuzzerInjectionPoint(4);
        return f5;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
`;
FuzzerInjectionPoint(7);
const v9 = JSON.stringify(v3, 2, v4);
FuzzerInjectionPoint(8);
const v11 = Uint8Array.constructor;
FuzzerInjectionPoint(9);
try { v11(v9, Uint8Array); } catch (e) {}
FuzzerInjectionPoint(10);