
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
    for (let [i7, i8] = (() => {
FuzzerInjectionPoint(6);
            let v5 = 10;
FuzzerInjectionPoint(7);
            v5--;
FuzzerInjectionPoint(8);
            return [0, v5];
FuzzerInjectionPoint(9);
        })();

        i7;

        ) {
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    v2++;
FuzzerInjectionPoint(14);
    class C14 {

    }
FuzzerInjectionPoint(16);
    const v15 = C14.__lookupGetter__;
FuzzerInjectionPoint(17);
    const v16 = v15[4];
FuzzerInjectionPoint(18);
    class C17 {

    }
FuzzerInjectionPoint(20);
    with (/\11/msgiy) {
FuzzerInjectionPoint(21);
        for (let v19 = 0; v19 < 5; v19++) {
FuzzerInjectionPoint(22);
            try { C17["m"](); } catch (e) {}
FuzzerInjectionPoint(23);
        }
FuzzerInjectionPoint(24);
    }
FuzzerInjectionPoint(25);
    try { v15(Uint16Array); } catch (e) {}
FuzzerInjectionPoint(26);
    const v28 = {

        3735770665: v2,

        n(a24, a25, a26, a27) {
FuzzerInjectionPoint(29);
            return v16;
FuzzerInjectionPoint(30);
        },

    };
FuzzerInjectionPoint(32);
    return f1;
FuzzerInjectionPoint(33);
}
FuzzerInjectionPoint(34);
f1();
FuzzerInjectionPoint(35);
f1();
FuzzerInjectionPoint(36);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(37);
f1();