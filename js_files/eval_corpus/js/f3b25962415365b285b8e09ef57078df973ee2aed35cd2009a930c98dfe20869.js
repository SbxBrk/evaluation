
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [2.220446049250313e-16];
FuzzerInjectionPoint(2);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(3);
    const v19 = {

        o(a6, a7) {
FuzzerInjectionPoint(5);
            function f8() {
FuzzerInjectionPoint(6);
                for (let v9 = 0; v9 < 5; v9++) {
FuzzerInjectionPoint(7);
                }
FuzzerInjectionPoint(8);
                return f8;
FuzzerInjectionPoint(9);
            }
FuzzerInjectionPoint(10);
            f8();
FuzzerInjectionPoint(11);
            f8();
FuzzerInjectionPoint(12);
            %OptimizeMaglevOnNextCall(f8);
FuzzerInjectionPoint(13);
            f8();
FuzzerInjectionPoint(14);
            a6.flatMap();
FuzzerInjectionPoint(15);
            gc(this);
FuzzerInjectionPoint(16);
            return a3;
FuzzerInjectionPoint(17);
        },

        [a2](a17, a18) {
FuzzerInjectionPoint(19);
        },

    };
FuzzerInjectionPoint(21);
    try { v19.o(); } catch (e) {}
FuzzerInjectionPoint(22);
    try { v19.o(v0); } catch (e) {}
FuzzerInjectionPoint(23);
    const v24 = new Int32Array(3069);
FuzzerInjectionPoint(24);
    function f25() {
FuzzerInjectionPoint(25);
        for (let v26 = 0; v26 < 5; v26++) {
FuzzerInjectionPoint(26);
            v24[v26];
FuzzerInjectionPoint(27);
        }
FuzzerInjectionPoint(28);
    }
FuzzerInjectionPoint(29);
    f25();
FuzzerInjectionPoint(30);
    f25();
FuzzerInjectionPoint(31);
    %OptimizeMaglevOnNextCall(f25);
FuzzerInjectionPoint(32);
    f25();
FuzzerInjectionPoint(33);
    return f1;
FuzzerInjectionPoint(34);
}
FuzzerInjectionPoint(35);
const v31 = f1(f1, v0, f1);
FuzzerInjectionPoint(36);
f1(v31, v0, v31);
FuzzerInjectionPoint(37);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(38);
f1();