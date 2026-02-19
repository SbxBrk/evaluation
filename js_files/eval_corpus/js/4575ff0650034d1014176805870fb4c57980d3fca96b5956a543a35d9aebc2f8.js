
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2() {
FuzzerInjectionPoint(2);
    function f4(a5) {
FuzzerInjectionPoint(3);
        const v10 = {

            __proto__: a5,

            valueOf(a7, a8) {
FuzzerInjectionPoint(6);
                super.a;
FuzzerInjectionPoint(7);
            },

        };
FuzzerInjectionPoint(9);
        v10.valueOf();
FuzzerInjectionPoint(10);
        return v10;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    f4();
FuzzerInjectionPoint(13);
    f4(Math);
FuzzerInjectionPoint(14);
    for (let v14 = 0; v14 < 5; v14++) {
FuzzerInjectionPoint(15);
        function f15() {
FuzzerInjectionPoint(16);
            for (let v16 = 0; v16 < 5; v16++) {
FuzzerInjectionPoint(17);
                [-865879.4747004735];
FuzzerInjectionPoint(18);
                Uint8Array.name;
FuzzerInjectionPoint(19);
                try { Symbol(); } catch (e) {}
FuzzerInjectionPoint(20);
                class C22 {

                }
FuzzerInjectionPoint(22);
                `e${0.01916964444945002}bigint`;
FuzzerInjectionPoint(23);
            }
FuzzerInjectionPoint(24);
        }
FuzzerInjectionPoint(25);
    }
FuzzerInjectionPoint(26);
}
FuzzerInjectionPoint(27);
f2();
FuzzerInjectionPoint(28);
f2();
FuzzerInjectionPoint(29);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(30);
f2();