
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
class C1 extends f0 {

}
FuzzerInjectionPoint(6);
const v5 = new SharedArrayBuffer(C1, { maxByteLength: 389533262 });
FuzzerInjectionPoint(7);
const v7 = new Int8Array(v5);
FuzzerInjectionPoint(8);
v7.reverse();