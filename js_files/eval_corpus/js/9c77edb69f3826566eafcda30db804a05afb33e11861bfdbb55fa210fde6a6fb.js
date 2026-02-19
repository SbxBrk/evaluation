
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
const v1 = [C0];
FuzzerInjectionPoint(4);
const v4 = new Float32Array(C0);
FuzzerInjectionPoint(5);
function f5(a6) {
FuzzerInjectionPoint(6);
    for (let i9 = 0, i10 = 10;

        (() => {
FuzzerInjectionPoint(8);
            v1[i10] = i10;
FuzzerInjectionPoint(9);
            return i9 < i10;
FuzzerInjectionPoint(10);
        })();

        (() => {
FuzzerInjectionPoint(12);
            i9++;
FuzzerInjectionPoint(13);
            class C15 {

            }
FuzzerInjectionPoint(15);
            v4[268435441] = Uint16Array;
FuzzerInjectionPoint(16);
        })()) {
FuzzerInjectionPoint(17);
    }
FuzzerInjectionPoint(18);
    return a6;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
f5(f5);
FuzzerInjectionPoint(21);
f5();
FuzzerInjectionPoint(22);
%OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(23);
f5();