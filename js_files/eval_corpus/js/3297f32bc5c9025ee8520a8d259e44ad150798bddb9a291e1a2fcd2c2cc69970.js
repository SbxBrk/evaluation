
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    let v2 = -663532.7850352083;
FuzzerInjectionPoint(3);
    class C3 {

    }
FuzzerInjectionPoint(5);
    const v4 = v2++;
FuzzerInjectionPoint(6);
    const v5 = v4 / v4;
FuzzerInjectionPoint(7);
    class C6 {

    }
FuzzerInjectionPoint(9);
    class C7 {

    }
FuzzerInjectionPoint(11);
    with (/\11/msgiy) {
FuzzerInjectionPoint(12);
        for (let v9 = 0; v9 < 5; v9++) {
FuzzerInjectionPoint(13);
            let v11;
FuzzerInjectionPoint(14);
            try {
FuzzerInjectionPoint(15);
            const t0 = "m";
FuzzerInjectionPoint(16);
            v11 = t0(v9, Int8Array);
FuzzerInjectionPoint(17);
            } catch (e) {}
FuzzerInjectionPoint(18);
            try { C7[v11](); } catch (e) {}
FuzzerInjectionPoint(19);
        }
FuzzerInjectionPoint(20);
    }
FuzzerInjectionPoint(21);
    try { v5(); } catch (e) {}
FuzzerInjectionPoint(22);
    const v19 = {

        3735770665: v2,

        n(a15, a16, a17, a18) {
FuzzerInjectionPoint(25);
        },

    };
FuzzerInjectionPoint(27);
    return C3;
FuzzerInjectionPoint(28);
}
FuzzerInjectionPoint(29);
f1();
FuzzerInjectionPoint(30);
f1();
FuzzerInjectionPoint(31);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(32);
f1();