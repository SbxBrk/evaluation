
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    const v2 = Date + Date;
FuzzerInjectionPoint(3);
    function f3(a4, a5, a6, a7) {
FuzzerInjectionPoint(4);
        ~a4;
FuzzerInjectionPoint(5);
        return f3;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    f3(v2);
FuzzerInjectionPoint(8);
    f3();
FuzzerInjectionPoint(9);
    const v12 = [];
FuzzerInjectionPoint(10);
    function f13() {
FuzzerInjectionPoint(11);
        const v17 = {

            [v12]: 3.0,

            ...f3,

            __proto__: v12,

            valueOf() {
FuzzerInjectionPoint(16);
                this.reverse();
FuzzerInjectionPoint(17);
                const t0 = "dNd";
FuzzerInjectionPoint(18);
                t0[2699094064] -= v12;
FuzzerInjectionPoint(19);
                return this;
FuzzerInjectionPoint(20);
            },

        };
FuzzerInjectionPoint(22);
        v17.valueOf().entries();
FuzzerInjectionPoint(23);
        return v17;
FuzzerInjectionPoint(24);
    }
FuzzerInjectionPoint(25);
    try { f13(); } catch (e) {}
FuzzerInjectionPoint(26);
    const v22 = {

        get f() {
FuzzerInjectionPoint(28);
            return this;
FuzzerInjectionPoint(29);
        },

    };
FuzzerInjectionPoint(31);
    return f1;
FuzzerInjectionPoint(32);
}
FuzzerInjectionPoint(33);
f1();
FuzzerInjectionPoint(34);
f1();
FuzzerInjectionPoint(35);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(36);
f1();