
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = ([257,0,16,-12,-1545663704,60054,-1073741824,-350588351]).__proto__;
FuzzerInjectionPoint(2);
v1[1] = v1;
FuzzerInjectionPoint(3);
const v3 = Array();
FuzzerInjectionPoint(4);
function f4() {
FuzzerInjectionPoint(5);
    return f4;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
function f5(a6) {
FuzzerInjectionPoint(8);
    return a6;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
Object.defineProperty(v1, 0, { configurable: true, get: f4, set: f5 });
FuzzerInjectionPoint(11);
for (const v7 in v3) {
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);