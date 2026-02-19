
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {
FuzzerInjectionPoint(2);
    return BigInt64Array;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v5 = Symbol.species;
FuzzerInjectionPoint(5);
Object.defineProperty(Symbol, v5, { writable: true, configurable: true, value: f1 });
FuzzerInjectionPoint(6);
const v6 = [v5,v5,v5,v5,v5];
FuzzerInjectionPoint(7);
v6.constructor = Symbol;
FuzzerInjectionPoint(8);
try { v6.concat(v6, Symbol, Symbol, f1, v5); } catch (e) {}
FuzzerInjectionPoint(9);