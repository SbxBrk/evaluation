
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = %WasmStruct();
FuzzerInjectionPoint(2);
function f2(a3) {
FuzzerInjectionPoint(3);
    return v0;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v4 = Symbol.species;
FuzzerInjectionPoint(6);
Symbol[v4] = f2;
FuzzerInjectionPoint(7);
const v5 = [v4,v4,v4,v4,v4];
FuzzerInjectionPoint(8);
v5.constructor = Symbol;
FuzzerInjectionPoint(9);
try { v5.concat(v0, Symbol, v4, v5, v0); } catch (e) {}
FuzzerInjectionPoint(10);