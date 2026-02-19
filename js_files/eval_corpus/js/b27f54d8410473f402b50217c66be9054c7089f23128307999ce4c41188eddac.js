
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v8 = {

        3735770665: -663532.7850352083,

        ..."replace",

        b: "replace",

        [-663532.7850352083]: "replace",

        get a() {
FuzzerInjectionPoint(8);
            let v5 = arguments;
FuzzerInjectionPoint(9);
            v5 >>>= v5;
FuzzerInjectionPoint(10);
            ("268435456").search(v5);
FuzzerInjectionPoint(11);
            ("268435456")[10];
FuzzerInjectionPoint(12);
            return f0;
FuzzerInjectionPoint(13);
        },

    };
FuzzerInjectionPoint(15);
    return v8;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
const v9 = f0();
FuzzerInjectionPoint(18);
const v10 = f0();
FuzzerInjectionPoint(19);
function f14(a15, a16, a17) {
FuzzerInjectionPoint(20);
    const v22 = {

        n(a19, a20, a21) {
FuzzerInjectionPoint(22);
            a21[512] = this;
FuzzerInjectionPoint(23);
            v9.__proto__ = a16;
FuzzerInjectionPoint(24);
            return 1073741823;
FuzzerInjectionPoint(25);
        },

        ...a17,

    };
FuzzerInjectionPoint(28);
    return v22;
FuzzerInjectionPoint(29);
}
FuzzerInjectionPoint(30);
f14(-1, v9, v10);
FuzzerInjectionPoint(31);
const v24 = f14(-1, v9);
FuzzerInjectionPoint(32);
try { v24.n(-1, 1073741823, 9223372036854775807); } catch (e) {}