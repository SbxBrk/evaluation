
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    let v4;
FuzzerInjectionPoint(3);
    try { v4 = a3(); } catch (e) {}
FuzzerInjectionPoint(4);
    function f5(a6) {
FuzzerInjectionPoint(5);
        const v8 = (-1.5617267523669865e+308).toLocaleString(-1.5617267523669865e+308, -1.5617267523669865e+308);
FuzzerInjectionPoint(6);
        class C9 {

            static {
FuzzerInjectionPoint(8);
                try {
FuzzerInjectionPoint(9);
                    eval(v8);
FuzzerInjectionPoint(10);
                } catch(e13) {
FuzzerInjectionPoint(11);
                }
FuzzerInjectionPoint(12);
            }

        }
FuzzerInjectionPoint(14);
        class C14 {

        }
FuzzerInjectionPoint(16);
        class C15 {

            constructor(a17, a18) {
FuzzerInjectionPoint(18);
                this(C14);
FuzzerInjectionPoint(19);
            }

        }
FuzzerInjectionPoint(21);
        try { new C15(); } catch (e) {}
FuzzerInjectionPoint(22);
        class C21 {

            constructor(a23) {
FuzzerInjectionPoint(24);
                try {
FuzzerInjectionPoint(25);
                    super.o();
FuzzerInjectionPoint(26);
                    const v26 = new Int8Array();
FuzzerInjectionPoint(27);
                    for (const v27 of v26) {
FuzzerInjectionPoint(28);
                    }
FuzzerInjectionPoint(29);
                    super.b;
FuzzerInjectionPoint(30);
                } catch(e29) {
FuzzerInjectionPoint(31);
                }
FuzzerInjectionPoint(32);
            }

        }
FuzzerInjectionPoint(34);
        function f30() {
FuzzerInjectionPoint(35);
            for (let v31 = 0; v31 < 5; v31++) {
FuzzerInjectionPoint(36);
                const v32 = new C21(f30);
FuzzerInjectionPoint(37);
                const v33 = v32?.constructor;
FuzzerInjectionPoint(38);
                try { new v33(f0); } catch (e) {}
FuzzerInjectionPoint(39);
            }
FuzzerInjectionPoint(40);
            return f0;
FuzzerInjectionPoint(41);
        }
FuzzerInjectionPoint(42);
        f30();
FuzzerInjectionPoint(43);
        f30();
FuzzerInjectionPoint(44);
        return f30;
FuzzerInjectionPoint(45);
    }
FuzzerInjectionPoint(46);
    %OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(47);
    f5();
FuzzerInjectionPoint(48);
    return v4;
FuzzerInjectionPoint(49);
}
FuzzerInjectionPoint(50);
f0(f0, f0, f0);