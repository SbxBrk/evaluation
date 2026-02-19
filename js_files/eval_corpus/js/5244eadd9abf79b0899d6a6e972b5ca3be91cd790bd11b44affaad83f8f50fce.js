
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

    constructor(a3, a4) {
FuzzerInjectionPoint(6);
        super();
FuzzerInjectionPoint(7);
        f0 <<= a3;
FuzzerInjectionPoint(8);
    }

}
FuzzerInjectionPoint(10);
new C1();
FuzzerInjectionPoint(11);
const v10 = new SharedArrayBuffer(159, { maxByteLength: "4294967297" });
FuzzerInjectionPoint(12);
const v12 = new Int16Array(v10);
FuzzerInjectionPoint(13);
v12.lastIndexOf(f0);