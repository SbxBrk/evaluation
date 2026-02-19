
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [255,8,-4,1,1318086974];
FuzzerInjectionPoint(2);
const v2 = v0.entries();
FuzzerInjectionPoint(3);
function f3() {
FuzzerInjectionPoint(4);
    return v0;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const t5 = v2.__proto__;
FuzzerInjectionPoint(7);
t5[Float64Array] |= f3;
FuzzerInjectionPoint(8);