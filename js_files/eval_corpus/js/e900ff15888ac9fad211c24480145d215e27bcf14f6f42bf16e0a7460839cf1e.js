
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {
FuzzerInjectionPoint(2);
    const v5 = new Map(a2);
FuzzerInjectionPoint(3);
    v5.get(256);
FuzzerInjectionPoint(4);
    const v7 = [725580.2532631792,1000.0];
FuzzerInjectionPoint(5);
    try { v7.every(Map); } catch (e) {}
FuzzerInjectionPoint(6);
    const v9 = [1.0];
FuzzerInjectionPoint(7);
    const t5 = /abc+?CG/vgiy;
FuzzerInjectionPoint(8);
    delete t5.ignoreCase;
FuzzerInjectionPoint(9);
    function f12() {
FuzzerInjectionPoint(10);
        let v13 = undefined;
FuzzerInjectionPoint(11);
        v13 = v9;
FuzzerInjectionPoint(12);
        return f12;
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    return Map;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f1();
FuzzerInjectionPoint(17);
class C15 {

    constructor(a17, a18) {
FuzzerInjectionPoint(19);
        this.e(a18, a18, f1);
FuzzerInjectionPoint(20);
        %OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(21);
    }

    e = f1;

}
FuzzerInjectionPoint(24);
const v20 = new C15();
FuzzerInjectionPoint(25);
const t24 = v20.constructor;
FuzzerInjectionPoint(26);
new t24();