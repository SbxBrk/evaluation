
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v4 = {

        ..."setSeconds",

        c: 4294967297,

        get b() {
FuzzerInjectionPoint(6);
            return f0;
FuzzerInjectionPoint(7);
        },

    };
FuzzerInjectionPoint(9);
    return v4;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
function f6() {
FuzzerInjectionPoint(12);
    const v7 = [-48101,7,47339,-9];
FuzzerInjectionPoint(13);
    for (let v8 = 0; v8 < 5; v8++) {
FuzzerInjectionPoint(14);
        new f0();
FuzzerInjectionPoint(15);
        const t14 = {};
FuzzerInjectionPoint(16);
        t14.f = 1.027067208383031e+308;
FuzzerInjectionPoint(17);
        const t16 = {};
FuzzerInjectionPoint(18);
        t16.b = v7;
FuzzerInjectionPoint(19);
    }
FuzzerInjectionPoint(20);
    return v7;
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);
f6();
FuzzerInjectionPoint(23);
f6();
FuzzerInjectionPoint(24);
%OptimizeMaglevOnNextCall(f6);
FuzzerInjectionPoint(25);
f6();