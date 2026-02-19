
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = ++Float64Array;
FuzzerInjectionPoint(2);
function f4(a5, a6) {
FuzzerInjectionPoint(3);
    const v8 = Math.constructor;
FuzzerInjectionPoint(4);
    const v9 = v8.is(2030, v1);
FuzzerInjectionPoint(5);
    const v10 = v8.entries(Int16Array);
FuzzerInjectionPoint(6);
    v10.toSpliced(v9);
FuzzerInjectionPoint(7);
    return v10;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
class C12 {

    constructor(a14, a15) {
FuzzerInjectionPoint(11);
        const v16 = this.constructor;
FuzzerInjectionPoint(12);
        try { new v16(); } catch (e) {}
FuzzerInjectionPoint(13);
        this.e();
FuzzerInjectionPoint(14);
    }

    e = f4;

}
FuzzerInjectionPoint(17);
new C12();