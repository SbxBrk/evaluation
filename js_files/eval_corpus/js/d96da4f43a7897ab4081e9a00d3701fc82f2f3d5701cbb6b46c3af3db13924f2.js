
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    const v5 = a4 ?? a4;
FuzzerInjectionPoint(3);
    a2 ?? a2;
FuzzerInjectionPoint(4);
    const v7 = a2 ?? a2;
FuzzerInjectionPoint(5);
    const v8 = a3 ?? a3;
FuzzerInjectionPoint(6);
    const v9 = v8 ?? v8;
FuzzerInjectionPoint(7);
    v9 ?? v9;
FuzzerInjectionPoint(8);
    a3 ?? a3;
FuzzerInjectionPoint(9);
    let v12 = 129;
FuzzerInjectionPoint(10);
    const v13 = v12--;
FuzzerInjectionPoint(11);
    function f14(a15, a16, a17) {
FuzzerInjectionPoint(12);
        a15 ?? a15;
FuzzerInjectionPoint(13);
        a17 ?? a17;
FuzzerInjectionPoint(14);
        const v23 = {

            ...f14,

            get f() {
FuzzerInjectionPoint(17);
                return f1;
FuzzerInjectionPoint(18);
            },

            set c(a22) {
FuzzerInjectionPoint(20);
            },

            d: v5,

            [a16]: v12,

            ...v7,

            ...a15,

        };
FuzzerInjectionPoint(26);
        return v13;
FuzzerInjectionPoint(27);
    }
FuzzerInjectionPoint(28);
    try { f14(v7, v7, v7); } catch (e) {}
FuzzerInjectionPoint(29);
    const v29 = (4.0 / (-4294967297 & v7)) << v7;
FuzzerInjectionPoint(30);
    function f30(a31) {
FuzzerInjectionPoint(31);
        return a31;
FuzzerInjectionPoint(32);
    }
FuzzerInjectionPoint(33);
    f30.prototype;
FuzzerInjectionPoint(34);
    a4 ?? a4;
FuzzerInjectionPoint(35);
    const t32 = 13;
FuzzerInjectionPoint(36);
    t32.b = v29;
FuzzerInjectionPoint(37);
    return a4;
FuzzerInjectionPoint(38);
}
FuzzerInjectionPoint(39);
f1();
FuzzerInjectionPoint(40);
f1();
FuzzerInjectionPoint(41);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(42);
f1();