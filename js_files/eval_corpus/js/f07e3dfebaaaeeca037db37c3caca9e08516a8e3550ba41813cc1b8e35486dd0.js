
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
            i9--;
FuzzerInjectionPoint(12);
            const v14 = new Int32Array();
FuzzerInjectionPoint(13);
            v14[1867] = v14;
FuzzerInjectionPoint(14);
        })()) {
FuzzerInjectionPoint(15);
    }
FuzzerInjectionPoint(16);
    return Float32Array;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
f4();
FuzzerInjectionPoint(19);
f4(v3);
FuzzerInjectionPoint(20);
%OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(21);
f4(v3);