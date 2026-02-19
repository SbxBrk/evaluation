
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

    constructor(a3, a4, a5) {
FuzzerInjectionPoint(6);
        super();
FuzzerInjectionPoint(7);
        const v10 = new ArrayBuffer(3182, { maxByteLength: 3472 });
FuzzerInjectionPoint(8);
        const v12 = new Float32Array(v10);
FuzzerInjectionPoint(9);
        v12.lastIndexOf();
FuzzerInjectionPoint(10);
    }

}
FuzzerInjectionPoint(12);
new C1();