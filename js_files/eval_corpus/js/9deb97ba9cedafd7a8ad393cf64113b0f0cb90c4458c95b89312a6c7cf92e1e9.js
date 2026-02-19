
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [536870887,9223372036854775807,-1,-62483,-9007199254740991,-33305];
FuzzerInjectionPoint(2);
const v3 = new Float32Array();
FuzzerInjectionPoint(3);
v3.toJSON = v0;
FuzzerInjectionPoint(4);
const v4 = `
FuzzerInjectionPoint(5);
    const v5 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(6);
    v5 + v5;
FuzzerInjectionPoint(7);
`;
FuzzerInjectionPoint(8);
const v8 = JSON.stringify(v3, 2, v4);
FuzzerInjectionPoint(9);
const v10 = Uint8Array.constructor;
FuzzerInjectionPoint(10);
try { v10(v8); } catch (e) {}
FuzzerInjectionPoint(11);