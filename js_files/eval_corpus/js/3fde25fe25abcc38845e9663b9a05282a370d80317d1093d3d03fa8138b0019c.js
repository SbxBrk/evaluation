
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    function f2() {
FuzzerInjectionPoint(3);
        return f1;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    class C3 {

        static n(a5, a6, a7) {
FuzzerInjectionPoint(7);
        }

    }
FuzzerInjectionPoint(9);
    const v8 = new C3();
FuzzerInjectionPoint(10);
    for (let v9 = 0; v9 < 5; v9++) {
FuzzerInjectionPoint(11);
        const v12 = Array(122);
FuzzerInjectionPoint(12);
        v12[26] = v8;
FuzzerInjectionPoint(13);
        const v13 = [-1000000000000.0,2.0,-1e-15,-5.0050640670918645];
FuzzerInjectionPoint(14);
        const v14 = [3.0,-4.0,1.7976931348623157e+308,-1.0,-7.081833756406592];
FuzzerInjectionPoint(15);
        const v15 = [-596992.2717851705,1.3656356845740762e+308];
FuzzerInjectionPoint(16);
        function f16(a17, a18) {
FuzzerInjectionPoint(17);
            const v20 = {

                3: v14,

                [v12]: v13,

                valueOf() {
FuzzerInjectionPoint(21);
                    return v14;
FuzzerInjectionPoint(22);
                },

                ...v15,

            };
FuzzerInjectionPoint(25);
            return 536870889;
FuzzerInjectionPoint(26);
        }
FuzzerInjectionPoint(27);
        f16(v15);
FuzzerInjectionPoint(28);
        f16();
FuzzerInjectionPoint(29);
    }
FuzzerInjectionPoint(30);
    const v23 = f2.toString();
FuzzerInjectionPoint(31);
    v23.h = v23;
FuzzerInjectionPoint(32);
    v23.constructor.fromCharCode(536870889);
FuzzerInjectionPoint(33);
    return f1;
FuzzerInjectionPoint(34);
}
FuzzerInjectionPoint(35);
const t34 = f1();
FuzzerInjectionPoint(36);
t34();
FuzzerInjectionPoint(37);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(38);
f1();