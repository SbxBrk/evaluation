
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f1() {
FuzzerInjectionPoint(5);
    const v2 = `
FuzzerInjectionPoint(6);
        %OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(7);
    `;
FuzzerInjectionPoint(8);
    return v2[9];
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v4 = f1();
FuzzerInjectionPoint(11);
class C6 {

    constructor(a8, a9, a10) {
FuzzerInjectionPoint(13);
        eval(a10);
FuzzerInjectionPoint(14);
    }

}
FuzzerInjectionPoint(16);
const v13 = new C6();
FuzzerInjectionPoint(17);
const v14 = v13.constructor;
FuzzerInjectionPoint(18);
try { new v14("Ucgjk", v4, v4); } catch (e) {}