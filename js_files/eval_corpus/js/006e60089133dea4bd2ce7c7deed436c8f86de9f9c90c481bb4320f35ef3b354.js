
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /RC(Jox)/msg;
FuzzerInjectionPoint(2);
const v1 = /LJ/udi;
FuzzerInjectionPoint(3);
function f2(a3, a4) {
FuzzerInjectionPoint(4);
    const v10 = {

        toString(a6) {
FuzzerInjectionPoint(6);
            a4--;
FuzzerInjectionPoint(7);
            Math.hypot();
FuzzerInjectionPoint(8);
        },

    };
FuzzerInjectionPoint(10);
    return v10;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
const v11 = f2();
FuzzerInjectionPoint(13);
const v12 = f2(v1, v0);
FuzzerInjectionPoint(14);
class C14 {

    constructor(a16, a17) {
FuzzerInjectionPoint(16);
        const v18 = this.constructor;
FuzzerInjectionPoint(17);
        try { new v18(v11, v12); } catch (e) {}
FuzzerInjectionPoint(18);
        const v21 = new Date(a17);
FuzzerInjectionPoint(19);
        return v21;
FuzzerInjectionPoint(20);
    }

}
FuzzerInjectionPoint(22);
const v22 = new C14(C14, 9);
FuzzerInjectionPoint(23);
v22.toLocaleString(C14).codePointAt();