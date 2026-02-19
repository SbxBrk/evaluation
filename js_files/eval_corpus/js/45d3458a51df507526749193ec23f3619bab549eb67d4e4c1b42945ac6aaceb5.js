
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
BigInt64Array[Symbol.toPrimitive] = Date;
FuzzerInjectionPoint(2);
const v5 = new BigInt64Array(3395);
FuzzerInjectionPoint(3);
const v6 = [268435439,9007199254740992,-12,7,52412,13,65537,-4294967295,-65535];
FuzzerInjectionPoint(4);
function f7() {
FuzzerInjectionPoint(5);
    return v5.join(BigInt64Array);
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
v6[Symbol.toPrimitive] = f7;
FuzzerInjectionPoint(8);
function F10(a12) {
FuzzerInjectionPoint(9);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(10);
    Number.parseInt(a12, 16);
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
new F10(v6);
FuzzerInjectionPoint(13);