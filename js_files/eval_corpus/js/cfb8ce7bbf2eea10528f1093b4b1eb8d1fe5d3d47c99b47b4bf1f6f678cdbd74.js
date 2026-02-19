
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2() {
FuzzerInjectionPoint(2);
    return f2;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f3(a4, a5, a6, a7) {
FuzzerInjectionPoint(5);
    a4.prototype = a5;
FuzzerInjectionPoint(6);
    const v12 = {

        ...a7,

        get g() {
FuzzerInjectionPoint(9);
            for (let v9 = 0; v9 < 25; v9++) {
FuzzerInjectionPoint(10);
                a4["p" + v9] = v9;
FuzzerInjectionPoint(11);
            }
FuzzerInjectionPoint(12);
            return a6;
FuzzerInjectionPoint(13);
        },

    };
FuzzerInjectionPoint(15);
    return v12;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
const v13 = f3(f2);
FuzzerInjectionPoint(18);
f3(v13, 63544, 48071, v13);