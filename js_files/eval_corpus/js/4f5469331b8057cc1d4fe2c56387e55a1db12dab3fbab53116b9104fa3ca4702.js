
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v1 = [-916135905,13,28264,10108,268435441,512,61196,-9];
FuzzerInjectionPoint(3);
    const v2 = {};
FuzzerInjectionPoint(4);
    const t3 = v1.__proto__;
FuzzerInjectionPoint(5);
    t3[v2] **= v1;
FuzzerInjectionPoint(6);
    const v4 = {};
FuzzerInjectionPoint(7);
    return v4.constructor.assign(v4, v4);
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f0();
FuzzerInjectionPoint(10);
f0();
FuzzerInjectionPoint(11);