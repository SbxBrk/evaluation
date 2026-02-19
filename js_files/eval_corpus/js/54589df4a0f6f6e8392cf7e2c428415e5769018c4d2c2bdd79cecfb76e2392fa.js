
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /j\P{Decimal_Number}g*/mu;
FuzzerInjectionPoint(2);
function f1(a2, a3) {
FuzzerInjectionPoint(3);
    let v4 = new WebAssembly.Memory({ initial: 8, maximum: 8396, address: 'i32' });
FuzzerInjectionPoint(4);
    return d8.serializer.serialize(v4);
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
v0[Symbol.toPrimitive] = f1;
FuzzerInjectionPoint(7);
try { Math.abs(v0); } catch (e) {}
FuzzerInjectionPoint(8);