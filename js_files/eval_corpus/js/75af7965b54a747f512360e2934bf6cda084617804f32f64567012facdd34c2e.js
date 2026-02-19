
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new BigInt64Array(3395);
FuzzerInjectionPoint(2);
const v3 = [268435439,9007199254740992,-12,7,52412,13,65537,-4294967295,-65535];
FuzzerInjectionPoint(3);
function f4() {
FuzzerInjectionPoint(4);
    return v2.join(BigInt64Array);
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
v3[Symbol.toPrimitive] = f4;
FuzzerInjectionPoint(7);
function F8(a10) {
FuzzerInjectionPoint(8);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(9);
    Number.parseInt(a10, 16);
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
new F8(v3);
FuzzerInjectionPoint(12);