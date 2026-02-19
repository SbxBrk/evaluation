
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    const v9 = {

        m(a4, a5) {
FuzzerInjectionPoint(4);
            try {
FuzzerInjectionPoint(5);
                super.o();
FuzzerInjectionPoint(6);
            } catch(e7) {
FuzzerInjectionPoint(7);
                e7.stack;
FuzzerInjectionPoint(8);
            }
FuzzerInjectionPoint(9);
            return f1;
FuzzerInjectionPoint(10);
        },

    };
FuzzerInjectionPoint(12);
    v9.m();
FuzzerInjectionPoint(13);
    return v9;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
Float64Array.valueOf = f1;
FuzzerInjectionPoint(16);
function f11(a12, a13) {
FuzzerInjectionPoint(17);
    return a12;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
Float64Array.toString = f11;
FuzzerInjectionPoint(20);
const v15 = new Float32Array(f1, Float64Array, Float32Array);
FuzzerInjectionPoint(21);
v15[59] = Float64Array;