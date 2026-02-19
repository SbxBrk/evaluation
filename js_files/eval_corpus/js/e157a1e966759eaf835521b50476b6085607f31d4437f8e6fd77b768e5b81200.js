
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v6 = new Set(a3);
FuzzerInjectionPoint(3);
    function f7() {
FuzzerInjectionPoint(4);
        for (let v10 = 0; v10 < 5; v10++) {
FuzzerInjectionPoint(5);
            Uint8Array[3083 % v10];
FuzzerInjectionPoint(6);
        }
FuzzerInjectionPoint(7);
        let [v13] = v6;
FuzzerInjectionPoint(8);
        const v17 = {

            p(a15, a16) {
FuzzerInjectionPoint(10);
                return v13;
FuzzerInjectionPoint(11);
            },

        };
FuzzerInjectionPoint(13);
        v17.valueOf(v17);
FuzzerInjectionPoint(14);
        class C19 {

        }
FuzzerInjectionPoint(16);
        return f7;
FuzzerInjectionPoint(17);
    }
FuzzerInjectionPoint(18);
    const t17 = f7();
FuzzerInjectionPoint(19);
    t17();
FuzzerInjectionPoint(20);
    const v22 = Math.asin(a1);
FuzzerInjectionPoint(21);
    try { v22.from(); } catch (e) {}
FuzzerInjectionPoint(22);
    return f0;
FuzzerInjectionPoint(23);
}
FuzzerInjectionPoint(24);
const v24 = f0();
FuzzerInjectionPoint(25);
f0();
FuzzerInjectionPoint(26);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(27);
v24();