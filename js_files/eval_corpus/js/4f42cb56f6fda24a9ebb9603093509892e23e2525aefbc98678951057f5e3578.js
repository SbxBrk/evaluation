
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [536870887,9223372036854775807,-1,-62483,-9007199254740991,-33305];
FuzzerInjectionPoint(2);
const v3 = new Float32Array(v0, 2, 2);
FuzzerInjectionPoint(3);
v3.toJSON = v0;
FuzzerInjectionPoint(4);
const v4 = `
FuzzerInjectionPoint(5);
    ({}).constructor;
FuzzerInjectionPoint(6);
`;
FuzzerInjectionPoint(7);
const v8 = JSON.stringify(v3, 2, v4);
FuzzerInjectionPoint(8);
const v10 = Uint8Array.constructor;
FuzzerInjectionPoint(9);
try { v10(v8); } catch (e) {}
FuzzerInjectionPoint(10);