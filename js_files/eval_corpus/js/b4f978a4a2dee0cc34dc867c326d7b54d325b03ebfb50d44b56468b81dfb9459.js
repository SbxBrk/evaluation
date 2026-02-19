
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new BigInt64Array();
FuzzerInjectionPoint(2);
const v2 = [v1,v1,v1];
FuzzerInjectionPoint(3);
function f3() {
FuzzerInjectionPoint(4);
    return -1342242342;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
v2[Symbol.toPrimitive] = f3;
FuzzerInjectionPoint(7);
Uint8Array.fractionalSecondDigits = Int16Array.length;
FuzzerInjectionPoint(8);
const t7 = constructor(Symbol, v1).Intl.DateTimeFormat;
FuzzerInjectionPoint(9);
t7(constructor, Uint8Array).formatRangeToParts(v2, v1);
FuzzerInjectionPoint(10);