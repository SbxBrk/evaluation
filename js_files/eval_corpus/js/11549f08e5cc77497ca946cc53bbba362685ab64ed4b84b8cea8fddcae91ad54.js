
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
const v2 = new C1();
FuzzerInjectionPoint(4);
function f3(a4, a5) {
FuzzerInjectionPoint(5);
    a5[16] = C1;
FuzzerInjectionPoint(6);
    a5[8] = a5;
FuzzerInjectionPoint(7);
    a5[16];
FuzzerInjectionPoint(8);
    a5[16] = a5;
FuzzerInjectionPoint(9);
    const v9 = {

        set e(a8) {
FuzzerInjectionPoint(11);
        },

    };
FuzzerInjectionPoint(13);
    Object.defineProperty(v9, "h", { writable: true, configurable: true, value: 4096 });
FuzzerInjectionPoint(14);
    class C10 {

    }
FuzzerInjectionPoint(16);
    function f11(a12, a13) {
FuzzerInjectionPoint(17);
        const v14 = { b: C10 };
FuzzerInjectionPoint(18);
    }
FuzzerInjectionPoint(19);
    return v9;
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
const v15 = f3(C1, v2);
FuzzerInjectionPoint(22);
f3(C1, C1);
FuzzerInjectionPoint(23);
class C17 {

    constructor(a19, a20) {
FuzzerInjectionPoint(25);
        const t24 = this.e;
FuzzerInjectionPoint(26);
        t24(f3, this);
FuzzerInjectionPoint(27);
        f3(this, v15);
FuzzerInjectionPoint(28);
        %OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(29);
    }

    e = f3;

}
FuzzerInjectionPoint(32);
const v24 = new C17(C1, v15);
FuzzerInjectionPoint(33);
new C17(v24, v15);