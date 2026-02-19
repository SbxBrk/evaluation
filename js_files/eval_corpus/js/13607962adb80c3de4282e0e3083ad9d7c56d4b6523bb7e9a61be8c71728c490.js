
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    return 1073741823;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f2() {
FuzzerInjectionPoint(5);
    return 1073741823;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f2[Symbol.toPrimitive] = f1;
FuzzerInjectionPoint(8);
Symbol.minimum = f2;
FuzzerInjectionPoint(9);
let v5 = new WebAssembly.Memory({ initial: 6, address: 'i32' });
FuzzerInjectionPoint(10);
const v6 = v5.constructor;
FuzzerInjectionPoint(11);
try { new v6(Symbol); } catch (e) {}
FuzzerInjectionPoint(12);