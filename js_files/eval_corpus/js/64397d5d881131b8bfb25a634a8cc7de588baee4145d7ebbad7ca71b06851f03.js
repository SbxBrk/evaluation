
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Date(Date);
FuzzerInjectionPoint(2);
function f3(a4) {
FuzzerInjectionPoint(3);
    for (let i7 = 0, i8 = 10;

        i8;

        (() => {
FuzzerInjectionPoint(6);
            i8--;
FuzzerInjectionPoint(7);
            if (i8) {
FuzzerInjectionPoint(8);
                i7 <= Float32Array;
FuzzerInjectionPoint(9);
                const v15 = [];
FuzzerInjectionPoint(10);
                Reflect.apply(v1.getUTCDate, v1, v15);
FuzzerInjectionPoint(11);
            }
FuzzerInjectionPoint(12);
            const v18 = new Int32Array();
FuzzerInjectionPoint(13);
            v18[1867] = v18;
FuzzerInjectionPoint(14);
        })()) {
FuzzerInjectionPoint(15);
    }
FuzzerInjectionPoint(16);
    return f3;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
f3(v1);
FuzzerInjectionPoint(19);
f3();
FuzzerInjectionPoint(20);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(21);
f3(Date);