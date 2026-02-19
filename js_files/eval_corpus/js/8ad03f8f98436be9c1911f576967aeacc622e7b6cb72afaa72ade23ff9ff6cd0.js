
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 {

}
FuzzerInjectionPoint(3);
let v3 = undefined;
FuzzerInjectionPoint(4);
const v4 = [5.0,904.5859805597661];
FuzzerInjectionPoint(5);
function f5() {
FuzzerInjectionPoint(6);
    for (let v6 = 0; v6 < 5; v6++) {
FuzzerInjectionPoint(7);
        const v7 = v6 - v6;
FuzzerInjectionPoint(8);
        v7 & v7;
FuzzerInjectionPoint(9);
        const v9 = [-865879.4747004735];
FuzzerInjectionPoint(10);
        function f10(a11) {
FuzzerInjectionPoint(11);
            const v14 = {

                a: v6,

                ...v9,

                set a(a13) {
FuzzerInjectionPoint(15);
                },

            };
FuzzerInjectionPoint(17);
        }
FuzzerInjectionPoint(18);
        f10?.constructor;
FuzzerInjectionPoint(19);
        f10();
FuzzerInjectionPoint(20);
        let v18;
FuzzerInjectionPoint(21);
        try { v18 = new Symbol(); } catch (e) {}
FuzzerInjectionPoint(22);
        v18 ?? v18;
FuzzerInjectionPoint(23);
        const v20 = v3--;
FuzzerInjectionPoint(24);
        v20 ^ v20;
FuzzerInjectionPoint(25);
    }
FuzzerInjectionPoint(26);
    const v22 = { ...v4 };
FuzzerInjectionPoint(27);
    v22[0] = v22;
FuzzerInjectionPoint(28);
    const v24 = Symbol();
FuzzerInjectionPoint(29);
    class C25 extends C2 {

        static #a = 127;

        static #b = 1024;

    }
FuzzerInjectionPoint(33);
    Array(36, Array);
FuzzerInjectionPoint(34);
    new C25();
FuzzerInjectionPoint(35);
    v24.description;
FuzzerInjectionPoint(36);
    Symbol.for();
FuzzerInjectionPoint(37);
}
FuzzerInjectionPoint(38);
f5();
FuzzerInjectionPoint(39);
f5();
FuzzerInjectionPoint(40);
%OptimizeMaglevOnNextCall(f5);
FuzzerInjectionPoint(41);
gc();
FuzzerInjectionPoint(42);
f5();