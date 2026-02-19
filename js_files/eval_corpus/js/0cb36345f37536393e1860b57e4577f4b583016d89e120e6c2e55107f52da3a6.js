
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
new C0();
FuzzerInjectionPoint(4);
function f2() {
FuzzerInjectionPoint(5);
    return {};
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
let v4 = f2();
FuzzerInjectionPoint(8);
const v5 = [-865879.4747004735];
FuzzerInjectionPoint(9);
function f6() {
FuzzerInjectionPoint(10);
    for (let v8 = 0; v8 < 5; v8++) {
FuzzerInjectionPoint(11);
        v8 - v8;
FuzzerInjectionPoint(12);
        const v10 = [-865879.4747004735];
FuzzerInjectionPoint(13);
        function f12(a13) {
FuzzerInjectionPoint(14);
            const v17 = {

                a: v8,

                a: -163530867,

                ...v10,

                get f() {
FuzzerInjectionPoint(19);
                },

                set a(a16) {
FuzzerInjectionPoint(21);
                    super[a16] = this;
FuzzerInjectionPoint(22);
                },

            };
FuzzerInjectionPoint(24);
        }
FuzzerInjectionPoint(25);
        f12();
FuzzerInjectionPoint(26);
        try { new Symbol(); } catch (e) {}
FuzzerInjectionPoint(27);
        v4--;
FuzzerInjectionPoint(28);
    }
FuzzerInjectionPoint(29);
    const v26 = {

        a: -4294967295,

        a: -163530867,

        ...v5,

        get f() {
FuzzerInjectionPoint(34);
        },

        set b(a25) {
FuzzerInjectionPoint(36);
        },

    };
FuzzerInjectionPoint(38);
    v26[0] = v26;
FuzzerInjectionPoint(39);
    Symbol();
FuzzerInjectionPoint(40);
}
FuzzerInjectionPoint(41);
f6();
FuzzerInjectionPoint(42);
f6();
FuzzerInjectionPoint(43);
%OptimizeMaglevOnNextCall(f6);
FuzzerInjectionPoint(44);
f6();