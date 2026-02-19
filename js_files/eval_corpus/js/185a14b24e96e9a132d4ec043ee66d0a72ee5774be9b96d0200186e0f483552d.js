
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [13,5,-10,-9007199254740990,1073741825,-697693724,15];
FuzzerInjectionPoint(2);
function f1(a2, a3) {
FuzzerInjectionPoint(3);
    function f4() {
FuzzerInjectionPoint(4);
        const v12 = {

            p(a6, a7) {
FuzzerInjectionPoint(6);
                try { this.valueOf(); } catch (e) {}
FuzzerInjectionPoint(7);
                this.d = this;
FuzzerInjectionPoint(8);
                return a7;
FuzzerInjectionPoint(9);
            },

            ...v0,

            __proto__: f4,

            valueOf(a10, a11) {
FuzzerInjectionPoint(13);
                return v0;
FuzzerInjectionPoint(14);
            },

        };
FuzzerInjectionPoint(16);
        v12[3];
FuzzerInjectionPoint(17);
        v12.p();
FuzzerInjectionPoint(18);
        v12["p"]();
FuzzerInjectionPoint(19);
        return f4;
FuzzerInjectionPoint(20);
    }
FuzzerInjectionPoint(21);
    f4();
FuzzerInjectionPoint(22);
    f4();
FuzzerInjectionPoint(23);
    return a3;
FuzzerInjectionPoint(24);
}
FuzzerInjectionPoint(25);
const v19 = f1();
FuzzerInjectionPoint(26);
f1();
FuzzerInjectionPoint(27);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(28);
f1(v0, v19);