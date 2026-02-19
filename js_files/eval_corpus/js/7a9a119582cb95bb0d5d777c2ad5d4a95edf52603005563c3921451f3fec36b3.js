
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [536870887,9223372036854775807,-1,-62483,-9007199254740991,-33305];
FuzzerInjectionPoint(2);
v1.splice(Symbol);
FuzzerInjectionPoint(3);
const v5 = new Float32Array();
FuzzerInjectionPoint(4);
v5.toJSON = v1;
FuzzerInjectionPoint(5);
const v6 = `
FuzzerInjectionPoint(6);
    let {"b":v7,"c":v8,...v9} = Symbol;
FuzzerInjectionPoint(7);
`;
FuzzerInjectionPoint(8);
const v11 = JSON.stringify(v5, 2, v6);
FuzzerInjectionPoint(9);
const v13 = Uint8Array.constructor;
FuzzerInjectionPoint(10);
try { v13(v11); } catch (e) {}
FuzzerInjectionPoint(11);