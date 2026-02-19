
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-48636,47692,65536,-470671681,-9007199254740992,-1757194176,41857,-24900113,-9007199254740991];
FuzzerInjectionPoint(2);
function f2(a3) {
FuzzerInjectionPoint(3);
    for (let i6 = 0, i7 = 10;

        i6 < i7;

        (() => {
FuzzerInjectionPoint(6);
            i6 % i6;
FuzzerInjectionPoint(7);
            class C12 {

            }
FuzzerInjectionPoint(9);
        })()) {
FuzzerInjectionPoint(10);
        const v15 = i6++;
FuzzerInjectionPoint(11);
        v0.length >>>= i6;
FuzzerInjectionPoint(12);
        const v16 = new Uint8ClampedArray(a3, a3, v15);
FuzzerInjectionPoint(13);
        v16[643] = v16;
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    return a3;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f2();
FuzzerInjectionPoint(18);
f2();
FuzzerInjectionPoint(19);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(20);
f2();