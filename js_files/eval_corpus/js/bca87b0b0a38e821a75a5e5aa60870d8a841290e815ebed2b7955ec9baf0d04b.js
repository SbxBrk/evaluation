
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new BigInt64Array(3395);
FuzzerInjectionPoint(2);
const v4 = [268435439,9007199254740992,-12,7,52412,13,65537,-4294967295,-65535];
FuzzerInjectionPoint(3);
function f5() {
FuzzerInjectionPoint(4);
    return v3.join("d");
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
v4[Symbol.toPrimitive] = f5;
FuzzerInjectionPoint(7);
function F9(a11) {
FuzzerInjectionPoint(8);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(9);
    Number.parseInt(a11, 16);
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
new F9(v4);
FuzzerInjectionPoint(12);