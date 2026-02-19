
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f3(a4, a5, a6) {
FuzzerInjectionPoint(2);
    return f3;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v7 = f3(1000, 9, 1000);
FuzzerInjectionPoint(5);
function f8(a9, a10) {
FuzzerInjectionPoint(6);
    const v13 = new Int8Array(3533);
FuzzerInjectionPoint(7);
    const v14 = v13[3133];
FuzzerInjectionPoint(8);
    v14 * v14;
FuzzerInjectionPoint(9);
    const v17 = `
FuzzerInjectionPoint(10);
        class C18 {

        }
FuzzerInjectionPoint(12);
        try { C18(Int8Array); } catch (e) {}
FuzzerInjectionPoint(13);
    `;
FuzzerInjectionPoint(14);
    eval(v17);
FuzzerInjectionPoint(15);
    const v22 = { a: v7 };
FuzzerInjectionPoint(16);
    return a10;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
f8();
FuzzerInjectionPoint(19);
class C24 {

    constructor(a26, a27) {
FuzzerInjectionPoint(21);
        this.e();
FuzzerInjectionPoint(22);
        %OptimizeFunctionOnNextCall(f8);
FuzzerInjectionPoint(23);
    }

    e = f8;

}
FuzzerInjectionPoint(26);
new C24();
FuzzerInjectionPoint(27);
new C24(1000, f8);