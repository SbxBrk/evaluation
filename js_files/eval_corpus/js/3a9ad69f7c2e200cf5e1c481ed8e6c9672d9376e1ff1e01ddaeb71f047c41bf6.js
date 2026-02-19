
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new SharedArrayBuffer();
FuzzerInjectionPoint(2);
function f5(a6) {
FuzzerInjectionPoint(3);
    return 0.21698151930654075;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
DataView.toString = f5;
FuzzerInjectionPoint(6);
new DataView(v2, Int32Array, DataView);
FuzzerInjectionPoint(7);