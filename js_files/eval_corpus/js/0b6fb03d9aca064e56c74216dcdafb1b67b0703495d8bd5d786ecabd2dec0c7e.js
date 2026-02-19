
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = Math.acosh(9007199254740990);
FuzzerInjectionPoint(2);
const v8 = new ArrayBuffer(1024, { maxByteLength: 1073741825 });
FuzzerInjectionPoint(3);
const v9 = new Uint8ClampedArray(v8);
FuzzerInjectionPoint(4);
function f10(a11, a12) {
FuzzerInjectionPoint(5);
    return v2;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
v9[Symbol.toPrimitive] = f10;
FuzzerInjectionPoint(8);
v9[543] = v9;
FuzzerInjectionPoint(9);