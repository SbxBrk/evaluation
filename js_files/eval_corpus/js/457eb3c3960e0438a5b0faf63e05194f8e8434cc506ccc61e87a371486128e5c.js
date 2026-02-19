
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [536870887,9223372036854775807,-1,-62483,-9007199254740991,-33305];
FuzzerInjectionPoint(2);
const v4 = new Float32Array(Symbol, 2, 2);
FuzzerInjectionPoint(3);
v4.toJSON = v1;
FuzzerInjectionPoint(4);
const v5 = `
FuzzerInjectionPoint(5);
    let {"b":v6,"c":v7,...v8} = Symbol;
FuzzerInjectionPoint(6);
`;
FuzzerInjectionPoint(7);
const v10 = JSON.stringify(v4, 2, v5);
FuzzerInjectionPoint(8);
const v12 = Uint8Array.constructor;
FuzzerInjectionPoint(9);
try { v12(v10); } catch (e) {}
FuzzerInjectionPoint(10);