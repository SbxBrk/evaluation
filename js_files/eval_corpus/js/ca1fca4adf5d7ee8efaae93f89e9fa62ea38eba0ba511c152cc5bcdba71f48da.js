
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = ++Float64Array;
FuzzerInjectionPoint(2);
function f3(a4, a5) {
FuzzerInjectionPoint(3);
    const v7 = Math.constructor;
FuzzerInjectionPoint(4);
    const v8 = v7.is(a5, v1);
FuzzerInjectionPoint(5);
    v7.entries(Int16Array).toSpliced(v8);
FuzzerInjectionPoint(6);
    return Math;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
class C11 {

    constructor(a13, a14) {
FuzzerInjectionPoint(10);
        const v15 = this.constructor;
FuzzerInjectionPoint(11);
        try { new v15(a13, Float64Array, a13, this, this); } catch (e) {}
FuzzerInjectionPoint(12);
        this.e(a14, f3, f3, Int16Array);
FuzzerInjectionPoint(13);
    }

    e = f3;

}
FuzzerInjectionPoint(16);
new C11(f3, v1);