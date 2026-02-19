
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
Symbol.minimum = f0;
FuzzerInjectionPoint(5);
let v2 = new WebAssembly.Memory({ initial: 6, address: 'i32' });
FuzzerInjectionPoint(6);
const v3 = v2.constructor;
FuzzerInjectionPoint(7);
try { new v3(Symbol); } catch (e) {}
FuzzerInjectionPoint(8);