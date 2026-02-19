
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    for (let i3 = 0, i4 = 2;

        i4;

        (() => {
FuzzerInjectionPoint(5);
            Math[2] = i4;
FuzzerInjectionPoint(6);
            function f8(a9, a10, a11, a12) {
FuzzerInjectionPoint(7);
                Math[2];
FuzzerInjectionPoint(8);
                return a10;
FuzzerInjectionPoint(9);
            }
FuzzerInjectionPoint(10);
            f8();
FuzzerInjectionPoint(11);
            --i4;
FuzzerInjectionPoint(12);
            const v17 = new Int32Array(2);
FuzzerInjectionPoint(13);
            v17[8] = v17;
FuzzerInjectionPoint(14);
            class C18 {

            }
FuzzerInjectionPoint(16);
        })()) {
FuzzerInjectionPoint(17);
    }
FuzzerInjectionPoint(18);
    return f0;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
const v21 = f0();
FuzzerInjectionPoint(21);
v21();
FuzzerInjectionPoint(22);
%OptimizeFunctionOnNextCall(v21);
FuzzerInjectionPoint(23);
v21();