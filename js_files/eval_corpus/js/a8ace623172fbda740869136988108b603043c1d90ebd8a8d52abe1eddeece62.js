
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new BigInt64Array(2564);
FuzzerInjectionPoint(2);
function f6(a7, a8) {
FuzzerInjectionPoint(3);
    a7[Symbol.toPrimitive] = f6;
FuzzerInjectionPoint(4);
    a7[1] = a7;
FuzzerInjectionPoint(5);
    const v12 = Array(a7);
FuzzerInjectionPoint(6);
    const v13 = { __proto__: v12 };
FuzzerInjectionPoint(7);
    return -1n;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f6(v2);
FuzzerInjectionPoint(10);
WeakSet[Symbol.toPrimitive] = f6;
FuzzerInjectionPoint(11);
function f17(a18, a19) {
FuzzerInjectionPoint(12);
    const v20 = { [WeakSet]: a19 };
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
const v23 = new Uint8Array(255);
FuzzerInjectionPoint(15);
v23.find(f17);
FuzzerInjectionPoint(16);