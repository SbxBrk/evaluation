
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = {};
FuzzerInjectionPoint(2);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(3);
    for (let v5 = 0; v5 < 5; v5++) {
FuzzerInjectionPoint(4);
        v0["p"] = v5;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    /abc?/musg;
FuzzerInjectionPoint(7);
    const v8 = /W/dsgi;
FuzzerInjectionPoint(8);
    const v9 = /ab\b\d\bcd/mvsgi;
FuzzerInjectionPoint(9);
    function f10(a11, a12) {
FuzzerInjectionPoint(10);
        const v16 = {

            valueOf(a14, a15) {
FuzzerInjectionPoint(12);
                return f1;
FuzzerInjectionPoint(13);
            },

        };
FuzzerInjectionPoint(15);
        function F17(a19, a20, a21) {
FuzzerInjectionPoint(16);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(17);
            a20.d = a20;
FuzzerInjectionPoint(18);
            a20.g = a20;
FuzzerInjectionPoint(19);
        }
FuzzerInjectionPoint(20);
        const v22 = new F17(v8, v8);
FuzzerInjectionPoint(21);
        const t20 = v22.constructor;
FuzzerInjectionPoint(22);
        new t20(v16, v16);
FuzzerInjectionPoint(23);
        return v22;
FuzzerInjectionPoint(24);
    }
FuzzerInjectionPoint(25);
    f10();
FuzzerInjectionPoint(26);
    f10();
FuzzerInjectionPoint(27);
    return v9;
FuzzerInjectionPoint(28);
}
FuzzerInjectionPoint(29);
f1(f1(), v0, v0);
FuzzerInjectionPoint(30);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(31);
f1();