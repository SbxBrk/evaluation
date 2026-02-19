
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {
FuzzerInjectionPoint(2);
    const v5 = `4294967295${true}1073741824`;
FuzzerInjectionPoint(3);
    function f6() {
FuzzerInjectionPoint(4);
        return v5;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    Math.sign(Uint8Array);
FuzzerInjectionPoint(7);
    return f1;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v9 = f1(f1, Uint8Array);
FuzzerInjectionPoint(10);
class C10 {

    constructor(a12, a13) {
FuzzerInjectionPoint(12);
        const t11 = this.e;
FuzzerInjectionPoint(13);
        t11(a13);
FuzzerInjectionPoint(14);
        %OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(15);
    }

    e = f1;

}
FuzzerInjectionPoint(18);
const v16 = new C10(v9, v9);
FuzzerInjectionPoint(19);
const t18 = v16.constructor;
FuzzerInjectionPoint(20);
new t18();