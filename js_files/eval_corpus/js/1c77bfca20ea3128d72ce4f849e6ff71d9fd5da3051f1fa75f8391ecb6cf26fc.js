
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-265444.74390862184,-1.784966222642185e+308,-9.77183870321355,2.220446049250313e-16,-1.7976931348623157e+308,2.0];
FuzzerInjectionPoint(2);
class C1 {

}
FuzzerInjectionPoint(4);
const v2 = [536870887,9223372036854775807,-1,-62483,-9007199254740991,-33305];
FuzzerInjectionPoint(5);
const v4 = `
FuzzerInjectionPoint(6);
    C1 = C1;
FuzzerInjectionPoint(7);
`;
FuzzerInjectionPoint(8);
const v6 = JSON.stringify(v2, 2, v4);
FuzzerInjectionPoint(9);
const v8 = Uint8Array.constructor;
FuzzerInjectionPoint(10);
try { v8(v6, v0); } catch (e) {}