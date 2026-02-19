
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-16,-2,6,10,-19609736,-9223372036854775808,-9223372036854775807];
FuzzerInjectionPoint(2);
const v2 = ([257,0,16,-12,-1545663704,60054,-1073741824,-350588351]).__proto__;
FuzzerInjectionPoint(3);
v2[1] = v0;
FuzzerInjectionPoint(4);
const v4 = Array();
FuzzerInjectionPoint(5);
function f5() {
FuzzerInjectionPoint(6);
    return v2;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
function f6(a7) {
FuzzerInjectionPoint(9);
    return a7;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
Object.defineProperty(v4, 0, { configurable: true, get: f5, set: f6 });
FuzzerInjectionPoint(12);
for (const v8 in v4) {
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);