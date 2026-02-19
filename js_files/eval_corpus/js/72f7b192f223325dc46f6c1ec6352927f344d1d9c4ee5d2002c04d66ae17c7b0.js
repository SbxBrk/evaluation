
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f6() {
FuzzerInjectionPoint(2);
    const v9 = { 536870912: "1000" };
FuzzerInjectionPoint(3);
    return -3;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
f6();
FuzzerInjectionPoint(6);
f6();
FuzzerInjectionPoint(7);
const v18 = {

    get c() {
FuzzerInjectionPoint(9);
        super.getUTCDate();
FuzzerInjectionPoint(10);
        return Math;
FuzzerInjectionPoint(11);
    },

};
FuzzerInjectionPoint(13);
class C19 {

    constructor(a21, a22) {
FuzzerInjectionPoint(15);
        const v23 = this.constructor;
FuzzerInjectionPoint(16);
        try { new v23(); } catch (e) {}
FuzzerInjectionPoint(17);
        f6();
FuzzerInjectionPoint(18);
    }

}
FuzzerInjectionPoint(20);
new C19(255, -1073741824n);