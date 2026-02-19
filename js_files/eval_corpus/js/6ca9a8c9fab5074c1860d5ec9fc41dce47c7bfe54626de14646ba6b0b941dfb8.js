
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2, a3) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v4 = [-11,-4294967295,9,7];
FuzzerInjectionPoint(5);
function f5(a6) {
FuzzerInjectionPoint(6);
    return F0;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
v4[Symbol.toPrimitive] = f5;
FuzzerInjectionPoint(9);
Symbol.address = v4;
FuzzerInjectionPoint(10);
let v9 = new WebAssembly.Memory({ initial: 6, address: 'i32' });
FuzzerInjectionPoint(11);
const v10 = v9.constructor;
FuzzerInjectionPoint(12);
try { new v10(Symbol); } catch (e) {}
FuzzerInjectionPoint(13);