
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    gc();
FuzzerInjectionPoint(3);
    const v13 = {

        set e(a6) {
FuzzerInjectionPoint(5);
            f0();
FuzzerInjectionPoint(6);
            for (let v11 = 0; v11 < 5; v11++) {
FuzzerInjectionPoint(7);
                [];
FuzzerInjectionPoint(8);
            }
FuzzerInjectionPoint(9);
        },

    };
FuzzerInjectionPoint(11);
    return v13;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f0();
FuzzerInjectionPoint(14);
f0();
FuzzerInjectionPoint(15);
-16n;
FuzzerInjectionPoint(16);
const v21 = /dKF/vgy;
FuzzerInjectionPoint(17);
v21.length = [2.2250738585072014e-308,-516551.3212629602,-2.7544129617076045,939.5692224186082];
FuzzerInjectionPoint(18);
("valueOf").replace(v21);