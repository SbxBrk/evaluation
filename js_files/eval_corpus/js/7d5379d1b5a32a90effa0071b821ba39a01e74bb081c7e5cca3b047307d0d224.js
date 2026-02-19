
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [536870887,9223372036854775807,-1,-62483,-9007199254740991,-33305];
FuzzerInjectionPoint(2);
const v2 = `
FuzzerInjectionPoint(3);
    class C3 {
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
`;
FuzzerInjectionPoint(6);
const v5 = JSON.stringify(v0, 2, v2);
FuzzerInjectionPoint(7);
const v7 = Uint8Array.constructor;
FuzzerInjectionPoint(8);
try { v7(v5); } catch (e) {}
FuzzerInjectionPoint(9);