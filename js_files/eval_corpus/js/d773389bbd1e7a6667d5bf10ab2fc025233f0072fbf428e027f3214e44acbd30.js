
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Float32Array();
FuzzerInjectionPoint(2);
function f4(a5) {
FuzzerInjectionPoint(3);
    for (let i8 = 0, i9 = 10;

        i8 < i9;

        (() => {
FuzzerInjectionPoint(6);
            const v14 = i8++ >= "x2Ik";
FuzzerInjectionPoint(7);
            class C15 {

            }
FuzzerInjectionPoint(9);
            v14 !== v14;
FuzzerInjectionPoint(10);
            v2[268435441] = Uint16Array;
FuzzerInjectionPoint(11);
        })()) {
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    return v2;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f4(v2);
FuzzerInjectionPoint(16);
f4();
FuzzerInjectionPoint(17);
%OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(18);
f4();