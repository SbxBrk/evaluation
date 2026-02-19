
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-865879.4747004735];
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    const v3 = new Int32Array();
FuzzerInjectionPoint(4);
    const v6 = new SharedArrayBuffer(5);
FuzzerInjectionPoint(5);
    const v8 = new Int8Array(v6);
FuzzerInjectionPoint(6);
    v3[v8] **= v0;
FuzzerInjectionPoint(7);
    return Int32Array;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f1();
FuzzerInjectionPoint(10);
f1();
FuzzerInjectionPoint(11);