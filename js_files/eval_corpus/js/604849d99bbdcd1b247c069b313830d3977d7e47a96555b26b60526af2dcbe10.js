
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [2.220446049250313e-16];
FuzzerInjectionPoint(2);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(3);
    const v15 = {

        o(a6, a7) {
FuzzerInjectionPoint(5);
            this.undefined();
FuzzerInjectionPoint(6);
            a6.flatMap(a3);
FuzzerInjectionPoint(7);
            gc(a2);
FuzzerInjectionPoint(8);
            return gc;
FuzzerInjectionPoint(9);
        },

        [a2](a13, a14) {
FuzzerInjectionPoint(11);
        },

    };
FuzzerInjectionPoint(13);
    try { v15.o(); } catch (e) {}
FuzzerInjectionPoint(14);
    try { v15.o(v0); } catch (e) {}
FuzzerInjectionPoint(15);
    v15.undefined();
FuzzerInjectionPoint(16);
    const v21 = new Int32Array(3069);
FuzzerInjectionPoint(17);
    function f22() {
FuzzerInjectionPoint(18);
        for (let v23 = 0; v23 < 5; v23++) {
FuzzerInjectionPoint(19);
            v21[v23];
FuzzerInjectionPoint(20);
        }
FuzzerInjectionPoint(21);
    }
FuzzerInjectionPoint(22);
    f22();
FuzzerInjectionPoint(23);
    f22();
FuzzerInjectionPoint(24);
    %OptimizeMaglevOnNextCall(f22);
FuzzerInjectionPoint(25);
    f22();
FuzzerInjectionPoint(26);
    return f1;
FuzzerInjectionPoint(27);
}
FuzzerInjectionPoint(28);
f1();
FuzzerInjectionPoint(29);
f1();
FuzzerInjectionPoint(30);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(31);
f1();