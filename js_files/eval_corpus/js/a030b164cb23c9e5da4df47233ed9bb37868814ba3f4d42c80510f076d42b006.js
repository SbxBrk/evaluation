
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (let i2 = 0, i3 = 10; i3; i3--) {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
function f9(a10, a11) {
FuzzerInjectionPoint(4);
    const v13 = new ArrayBuffer(a10, a11);
FuzzerInjectionPoint(5);
    const v15 = new DataView(v13);
FuzzerInjectionPoint(6);
    function f16(a17, a18, a19) {
FuzzerInjectionPoint(7);
        const v21 = ({ value: v15 }).value;
FuzzerInjectionPoint(8);
        try { v21.setFloat32(); } catch (e) {}
FuzzerInjectionPoint(9);
        return a10;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    const v23 = f16.call(f9, f9, a11, f9, a11);
FuzzerInjectionPoint(12);
    f16(a10, v13, v23);
FuzzerInjectionPoint(13);
    return v23;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
const v25 = f9(f9, f9);
FuzzerInjectionPoint(16);
class C26 {

    constructor(a28, a29) {
FuzzerInjectionPoint(18);
        this.e();
FuzzerInjectionPoint(19);
        %OptimizeFunctionOnNextCall(f9);
FuzzerInjectionPoint(20);
    }

    e = f9;

}
FuzzerInjectionPoint(23);
new C26(f9, v25);
FuzzerInjectionPoint(24);
new C26(C26, v25);