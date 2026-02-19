
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
const v3 = new Float32Array(C0, C0, Uint16Array);
FuzzerInjectionPoint(4);
function f4(a5) {
FuzzerInjectionPoint(5);
    for (let i8 = 0, i9 = 10;

        (() => {
FuzzerInjectionPoint(7);
            C0[i9] = i9;
FuzzerInjectionPoint(8);
            return i8 < i9;
FuzzerInjectionPoint(9);
        })();

        (() => {
FuzzerInjectionPoint(11);
            i8++;
FuzzerInjectionPoint(12);
            class C14 {

            }
FuzzerInjectionPoint(14);
            v3[268435441] = Uint16Array;
FuzzerInjectionPoint(15);
        })()) {
FuzzerInjectionPoint(16);
    }
FuzzerInjectionPoint(17);
    return Float32Array;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
f4(C0);
FuzzerInjectionPoint(20);
f4();
FuzzerInjectionPoint(21);
%OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(22);
f4(C0);