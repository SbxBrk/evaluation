
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2() {
FuzzerInjectionPoint(2);
    const v9 = {

        valueOf() {
FuzzerInjectionPoint(4);
            let v5 = -13832;
FuzzerInjectionPoint(5);
            Math.atan2(-3, -14n);
FuzzerInjectionPoint(6);
            return v5++;
FuzzerInjectionPoint(7);
        },

    };
FuzzerInjectionPoint(9);
    const v10 = [536870912,4];
FuzzerInjectionPoint(10);
    v10[7] = 6.832527073193283;
FuzzerInjectionPoint(11);
    const v11 = v10[5];
FuzzerInjectionPoint(12);
    try { v9.valueOf(); } catch (e) {}
FuzzerInjectionPoint(13);
    v11?.[9];
FuzzerInjectionPoint(14);
    return v9;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f2();
FuzzerInjectionPoint(17);
f2();
FuzzerInjectionPoint(18);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(19);
f2();