
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = (522.9316966056751).__proto__;
FuzzerInjectionPoint(2);
function f3() {
FuzzerInjectionPoint(3);
    return BigInt64Array;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
v2[Symbol.toPrimitive] = f3;
FuzzerInjectionPoint(6);
try { JSON.stringify(JSON, v2, v2); } catch (e) {}
FuzzerInjectionPoint(7);