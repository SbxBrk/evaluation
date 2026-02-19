
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    let v3 = -3115n;
FuzzerInjectionPoint(3);
    v3++;
FuzzerInjectionPoint(4);
    const v5 = v3 * v3;
FuzzerInjectionPoint(5);
    const v6 = {};
FuzzerInjectionPoint(6);
    -v5;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
class C8 {

    constructor(a10, a11) {
FuzzerInjectionPoint(10);
        const v12 = this.constructor;
FuzzerInjectionPoint(11);
        try { new v12(a10, a11); } catch (e) {}
FuzzerInjectionPoint(12);
        a11.constructor();
FuzzerInjectionPoint(13);
    }

}
FuzzerInjectionPoint(15);
const v15 = new f0(f0, f0);
FuzzerInjectionPoint(16);
new C8(f0, v15);