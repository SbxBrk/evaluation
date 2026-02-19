
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Float32Array(512);
FuzzerInjectionPoint(2);
let v3 = 268435441;
FuzzerInjectionPoint(3);
function f4(a5) {
FuzzerInjectionPoint(4);
    for (let [i8, i9] = (() => {
FuzzerInjectionPoint(5);
            let v6 = 0;
FuzzerInjectionPoint(6);
            [v6,a5,v3] = v2;
FuzzerInjectionPoint(7);
            return [v6, 10];
FuzzerInjectionPoint(8);
        })();

        i9;

        (() => {
FuzzerInjectionPoint(11);
            const v12 = i9 * i9;
FuzzerInjectionPoint(12);
            i9--;
FuzzerInjectionPoint(13);
            const v15 = new Int32Array(v3, v12);
FuzzerInjectionPoint(14);
            const v16 = new Int32Array(v15);
FuzzerInjectionPoint(15);
            v16[1867] = v16;
FuzzerInjectionPoint(16);
        })()) {
FuzzerInjectionPoint(17);
    }
FuzzerInjectionPoint(18);
    return Float32Array;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
f4();
FuzzerInjectionPoint(21);
f4();
FuzzerInjectionPoint(22);
%OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(23);
f4();