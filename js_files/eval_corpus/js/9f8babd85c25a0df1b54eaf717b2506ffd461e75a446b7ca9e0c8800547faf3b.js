
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

}
FuzzerInjectionPoint(3);
let v4 = undefined;
FuzzerInjectionPoint(4);
const v5 = [-865879.4747004735];
FuzzerInjectionPoint(5);
function f6() {
FuzzerInjectionPoint(6);
    for (let v8 = 0; v8 < 5; v8++) {
FuzzerInjectionPoint(7);
        const v9 = v8 - v8;
FuzzerInjectionPoint(8);
        v9 & v9;
FuzzerInjectionPoint(9);
        const v11 = [-865879.4747004735];
FuzzerInjectionPoint(10);
        function f12(a13) {
FuzzerInjectionPoint(11);
            const v17 = {

                a: v8,

                ...v11,

                get f() {
FuzzerInjectionPoint(15);
                },

                set a(a16) {
FuzzerInjectionPoint(17);
                    super[a16] = this;
FuzzerInjectionPoint(18);
                },

            };
FuzzerInjectionPoint(20);
        }
FuzzerInjectionPoint(21);
        const v18 = f12?.constructor;
FuzzerInjectionPoint(22);
        try { new v18(-163530867); } catch (e) {}
FuzzerInjectionPoint(23);
        f12();
FuzzerInjectionPoint(24);
        let v22;
FuzzerInjectionPoint(25);
        try { v22 = new Symbol(); } catch (e) {}
FuzzerInjectionPoint(26);
        v22 ?? v22;
FuzzerInjectionPoint(27);
        const v24 = v4--;
FuzzerInjectionPoint(28);
        v24 ^ v24;
FuzzerInjectionPoint(29);
    }
FuzzerInjectionPoint(30);
    const v29 = {

        ...v5,

        get f() {
FuzzerInjectionPoint(33);
        },

        set b(a28) {
FuzzerInjectionPoint(35);
        },

    };
FuzzerInjectionPoint(37);
    v29[0] = v29;
FuzzerInjectionPoint(38);
    v29[0] = v29;
FuzzerInjectionPoint(39);
    const v31 = Symbol();
FuzzerInjectionPoint(40);
    class C32 extends C3 {

        static #a = 127;

        static #b = 1024;

    }
FuzzerInjectionPoint(44);
    new C32();
FuzzerInjectionPoint(45);
    for (let i = 0; i < 5; i++) {
FuzzerInjectionPoint(46);
        new Array(36, Array);
FuzzerInjectionPoint(47);
    }
FuzzerInjectionPoint(48);
    new C32();
FuzzerInjectionPoint(49);
    v31.description;
FuzzerInjectionPoint(50);
    Symbol.for();
FuzzerInjectionPoint(51);
}
FuzzerInjectionPoint(52);
f6();
FuzzerInjectionPoint(53);
f6();
FuzzerInjectionPoint(54);
%OptimizeMaglevOnNextCall(f6);
FuzzerInjectionPoint(55);
gc();
FuzzerInjectionPoint(56);
f6();