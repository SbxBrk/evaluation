
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [128];
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    return f1;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v4 = f1 ** v0;
FuzzerInjectionPoint(6);
const v5 = new Uint8Array("8");
FuzzerInjectionPoint(7);
v5.indexOf(v4);
FuzzerInjectionPoint(8);