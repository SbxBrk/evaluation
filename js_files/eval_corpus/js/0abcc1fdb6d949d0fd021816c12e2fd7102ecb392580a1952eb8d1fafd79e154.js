
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f4(a5, a6) {
FuzzerInjectionPoint(5);
    function f7() {
FuzzerInjectionPoint(6);
        return a5;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    class C8 {

        constructor(a10, a11, a12, a13) {
FuzzerInjectionPoint(10);
            const v14 = this.constructor;
FuzzerInjectionPoint(11);
            try { new v14(a6, a11, "kS2QU", F0); } catch (e) {}
FuzzerInjectionPoint(12);
            this.constructor = f7;
FuzzerInjectionPoint(13);
            const v16 = this.constructor;
FuzzerInjectionPoint(14);
            let v17;
FuzzerInjectionPoint(15);
            try { v17 = v16(); } catch (e) {}
FuzzerInjectionPoint(16);
            const v22 = {

                ["kS2QU"](a19, a20) {
FuzzerInjectionPoint(18);
                    --F0;
FuzzerInjectionPoint(19);
                },

            };
FuzzerInjectionPoint(21);
            v17.length;
FuzzerInjectionPoint(22);
        }

    }
FuzzerInjectionPoint(24);
    new C8(f7, F0, F0, a5);
FuzzerInjectionPoint(25);
    return f4;
FuzzerInjectionPoint(26);
}
FuzzerInjectionPoint(27);
f4(f4);