
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4) {
FuzzerInjectionPoint(2);
    return 1;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
BigUint64Array[Symbol.toPrimitive] = f2;
FuzzerInjectionPoint(5);
Symbol.maximum = BigUint64Array;
FuzzerInjectionPoint(6);
Symbol.minimum = 5;
FuzzerInjectionPoint(7);
let v8 = new WebAssembly.Memory({ initial: 6, address: 'i32' });
FuzzerInjectionPoint(8);
const v9 = v8.constructor;
FuzzerInjectionPoint(9);
try { new v9(Symbol); } catch (e) {}
FuzzerInjectionPoint(10);