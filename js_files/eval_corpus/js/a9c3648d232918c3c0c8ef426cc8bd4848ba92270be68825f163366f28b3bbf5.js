
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
const v1 = [536870887,9223372036854775807,-1,-62483,-9007199254740991,-33305];
FuzzerInjectionPoint(4);
const v3 = `
FuzzerInjectionPoint(5);
    C0 = C0;
FuzzerInjectionPoint(6);
`;
FuzzerInjectionPoint(7);
const v5 = JSON.stringify(v1, 2, v3);
FuzzerInjectionPoint(8);
const v7 = Uint8Array.constructor;
FuzzerInjectionPoint(9);
try { v7(v5, C0); } catch (e) {}