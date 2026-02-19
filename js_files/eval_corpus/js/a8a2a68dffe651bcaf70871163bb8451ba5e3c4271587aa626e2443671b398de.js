
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return typeof f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v3 = new Set();
FuzzerInjectionPoint(5);
function f4() {
FuzzerInjectionPoint(6);
    v3.delete();
FuzzerInjectionPoint(7);
    const v16 = {

        p(a7, a8) {
FuzzerInjectionPoint(9);
            class C10 {

                constructor(a12, a13) {
FuzzerInjectionPoint(11);
                    1073741823 in this;
FuzzerInjectionPoint(12);
                }

            }
FuzzerInjectionPoint(14);
            new C10();
FuzzerInjectionPoint(15);
        },

    };
FuzzerInjectionPoint(17);
    v16["p"]("p");
FuzzerInjectionPoint(18);
    class C19 {

    }
FuzzerInjectionPoint(20);
    for (let v20 = 0; v20 < 25; v20++) {
FuzzerInjectionPoint(21);
        f0();
FuzzerInjectionPoint(22);
    }
FuzzerInjectionPoint(23);
    arguments.e = [-0.32165504736972217,1000000000.0,-6.742308918658757e+307,-110.97179883254466,1.0,-5.0,1.0,-3.4192482922177336e+307,1000000000.0,-3.259945905649073];
FuzzerInjectionPoint(24);
    return f4;
FuzzerInjectionPoint(25);
}
FuzzerInjectionPoint(26);
const v24 = f4();
FuzzerInjectionPoint(27);
f4();
FuzzerInjectionPoint(28);
%OptimizeFunctionOnNextCall(v24);
FuzzerInjectionPoint(29);
v24();