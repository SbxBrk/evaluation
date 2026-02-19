
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-265444.74390862184,-1.784966222642185e+308,-9.77183870321355,2.220446049250313e-16,-1.7976931348623157e+308,2.0];
FuzzerInjectionPoint(2);
const v1 = [536870887,9223372036854775807,-1,-62483,-9007199254740991,-33305];
FuzzerInjectionPoint(3);
const v3 = `
FuzzerInjectionPoint(4);
    v1.BigInt64Array;
FuzzerInjectionPoint(5);
`;
FuzzerInjectionPoint(6);
const v6 = JSON.stringify(v1, 2, v3);
FuzzerInjectionPoint(7);
const v8 = Uint8Array.constructor;
FuzzerInjectionPoint(8);
try { v8(v6, v0); } catch (e) {}
FuzzerInjectionPoint(9);