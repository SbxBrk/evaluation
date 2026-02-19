
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
/\xf0\x9f\x92\xa9?/mvsg;
FuzzerInjectionPoint(2);
function f6() {
FuzzerInjectionPoint(3);
    for (let v8 = 0; v8 < 5; v8++) {
FuzzerInjectionPoint(4);
        function f9() {
FuzzerInjectionPoint(5);
            try { Uint8Array(); } catch (e) {}
FuzzerInjectionPoint(6);
            function f13() {
FuzzerInjectionPoint(7);
                [536870912,4];
FuzzerInjectionPoint(8);
            }
FuzzerInjectionPoint(9);
            f13();
FuzzerInjectionPoint(10);
        }
FuzzerInjectionPoint(11);
        f9();
FuzzerInjectionPoint(12);
        f9();
FuzzerInjectionPoint(13);
        f9();
FuzzerInjectionPoint(14);
        function f19(a20) {
FuzzerInjectionPoint(15);
            const v23 = {

                a: v8,

                set a(a22) {
FuzzerInjectionPoint(18);
                    super[a22] = this;
FuzzerInjectionPoint(19);
                },

            };
FuzzerInjectionPoint(21);
            const v25 = {};
FuzzerInjectionPoint(22);
        }
FuzzerInjectionPoint(23);
        f19();
FuzzerInjectionPoint(24);
        try { Symbol(); } catch (e) {}
FuzzerInjectionPoint(25);
        class C29 {

            static {
FuzzerInjectionPoint(27);
            }

        }
FuzzerInjectionPoint(29);
        function f31() {
FuzzerInjectionPoint(30);
            return f31;
FuzzerInjectionPoint(31);
        }
FuzzerInjectionPoint(32);
        [9007199254740990,-9007199254740990,256];
FuzzerInjectionPoint(33);
        const v33 = {};
FuzzerInjectionPoint(34);
        `e${0.01916964444945002}bigint`;
FuzzerInjectionPoint(35);
    }
FuzzerInjectionPoint(36);
    const v37 = { 3789: "name" };
FuzzerInjectionPoint(37);
    v37[0] = v37;
FuzzerInjectionPoint(38);
}
FuzzerInjectionPoint(39);
f6();
FuzzerInjectionPoint(40);
f6();
FuzzerInjectionPoint(41);
%OptimizeMaglevOnNextCall(f6);
FuzzerInjectionPoint(42);
f6();