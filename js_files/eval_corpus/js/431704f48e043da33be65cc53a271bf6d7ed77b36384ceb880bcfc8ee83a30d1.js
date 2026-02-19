
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f5() {
FuzzerInjectionPoint(2);
    let v6 = -663532.7850352083;
FuzzerInjectionPoint(3);
    class C7 {

    }
FuzzerInjectionPoint(5);
    for (let [i11, i12] = (() => {
FuzzerInjectionPoint(6);
            let v9 = 10;
FuzzerInjectionPoint(7);
            v9--;
FuzzerInjectionPoint(8);
            return [0, v9];
FuzzerInjectionPoint(9);
        })();

        i11;

        ) {
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    const v17 = v6++;
FuzzerInjectionPoint(14);
    class C18 {

    }
FuzzerInjectionPoint(16);
    const v19 = C18.__lookupGetter__;
FuzzerInjectionPoint(17);
    v19[4] = v6;
FuzzerInjectionPoint(18);
    v19[4];
FuzzerInjectionPoint(19);
    for (let v21 = 0; v21 < 5; v21++) {
FuzzerInjectionPoint(20);
        eval(v17);
FuzzerInjectionPoint(21);
    }
FuzzerInjectionPoint(22);
    const v32 = {

        n(a28, a29, a30, a31) {
FuzzerInjectionPoint(24);
            return a30;
FuzzerInjectionPoint(25);
        },

    };
FuzzerInjectionPoint(27);
    return Uint32Array;
FuzzerInjectionPoint(28);
}
FuzzerInjectionPoint(29);
f5();
FuzzerInjectionPoint(30);
f5();
FuzzerInjectionPoint(31);
%OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(32);
f5();