
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

}
FuzzerInjectionPoint(3);
const v8 = new SharedArrayBuffer(174, { maxByteLength: 268435456 });
FuzzerInjectionPoint(4);
const v10 = new Int16Array(v8);
FuzzerInjectionPoint(5);
v10.includes(C3);
FuzzerInjectionPoint(6);
function f14(a15, a16, a17) {
FuzzerInjectionPoint(7);
    ({ ..."undefined" })[1];
FuzzerInjectionPoint(8);
    return 268435456;
FuzzerInjectionPoint(9);
}