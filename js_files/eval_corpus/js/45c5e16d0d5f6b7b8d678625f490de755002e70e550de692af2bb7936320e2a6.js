
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = -Infinity;
FuzzerInjectionPoint(2);
function f1(a2, a3) {
FuzzerInjectionPoint(3);
    const v4 = [512,37798,1484294510,-6300,-10,-536870912,-61478,2147483648];
FuzzerInjectionPoint(4);
    v4.e = v0;
FuzzerInjectionPoint(5);
    const v5 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

        0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

        0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

        0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

        0x01, 0x00,

    ])));
FuzzerInjectionPoint(11);
    const v6 = v4.e;
FuzzerInjectionPoint(12);
    const v8 = new Float32Array(a3, a2);
FuzzerInjectionPoint(13);
    v8[905] = v6;
FuzzerInjectionPoint(14);
    return v8;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f1();
FuzzerInjectionPoint(17);
class C10 {

    constructor(a12, a13) {
FuzzerInjectionPoint(19);
        this.e();
FuzzerInjectionPoint(20);
        %OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(21);
    }

    e = f1;

}
FuzzerInjectionPoint(24);
new C10();
FuzzerInjectionPoint(25);
new C10(C10, v0);