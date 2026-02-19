
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v5 = {

        m(a4) {
FuzzerInjectionPoint(4);
        },

        [-1000.0]: -1000.0,

        d: "trimRight",

    };
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
function f7(a8, a9, a10) {
FuzzerInjectionPoint(10);
    function f11(a12, a13, a14) {
FuzzerInjectionPoint(11);
        function f15() {
FuzzerInjectionPoint(12);
            const v16 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(13);
            for (let v17 = 0; v17 < 5; v17++) {
FuzzerInjectionPoint(14);
                function F19(a21, a22) {
FuzzerInjectionPoint(15);
                    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(16);
                    const v23 = a21.split;
FuzzerInjectionPoint(17);
                    Object.defineProperty(v23, "constructor", { writable: true, configurable: true, enumerable: true, value: f0 });
FuzzerInjectionPoint(18);
                    const t17 = v23.constructor;
FuzzerInjectionPoint(19);
                    t17();
FuzzerInjectionPoint(20);
                }
FuzzerInjectionPoint(21);
                new F19("-5");
FuzzerInjectionPoint(22);
                function f27(a28, a29) {
FuzzerInjectionPoint(23);
                }
FuzzerInjectionPoint(24);
                v16 != v17;
FuzzerInjectionPoint(25);
            }
FuzzerInjectionPoint(26);
            return f15;
FuzzerInjectionPoint(27);
        }
FuzzerInjectionPoint(28);
        Object.defineProperty(f15, "toString", { writable: true, enumerable: true, value: f15 });
FuzzerInjectionPoint(29);
        try { f15.toString(); } catch (e) {}
FuzzerInjectionPoint(30);
        f15();
FuzzerInjectionPoint(31);
        const v33 = { ...f11 };
FuzzerInjectionPoint(32);
    }
FuzzerInjectionPoint(33);
    try { f11(); } catch (e) {}
FuzzerInjectionPoint(34);
    function f35(a36) {
FuzzerInjectionPoint(35);
    }
FuzzerInjectionPoint(36);
    Uint16Array.toString = f35;
FuzzerInjectionPoint(37);
}
FuzzerInjectionPoint(38);
f7();
FuzzerInjectionPoint(39);
f7();
FuzzerInjectionPoint(40);
%OptimizeFunctionOnNextCall(f7);
FuzzerInjectionPoint(41);
f7();