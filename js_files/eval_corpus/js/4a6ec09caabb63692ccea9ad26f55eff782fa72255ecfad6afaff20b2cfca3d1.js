
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [257,0,16,-12,-1545663704,60054,-1073741824,-350588351];
FuzzerInjectionPoint(2);
function f1(a2, a3) {
FuzzerInjectionPoint(3);
    return v0;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const t4 = v0.__proto__;
FuzzerInjectionPoint(6);
t4.valueOf = f1;
FuzzerInjectionPoint(7);
for (const v7 in Array()) {
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);