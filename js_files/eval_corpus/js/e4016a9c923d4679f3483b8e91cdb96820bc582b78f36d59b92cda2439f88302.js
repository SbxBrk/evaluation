
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = {};
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    return v0;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const t4 = v0.__proto__;
FuzzerInjectionPoint(6);
t4[Symbol.toPrimitive] = f1;
FuzzerInjectionPoint(7);
JSON.stringify([1000.0,-5.0,-1.0,0.8844000676993781,1000000000.0]);
FuzzerInjectionPoint(8);