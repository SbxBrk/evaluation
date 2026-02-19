
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v9 = new BigUint64Array();
FuzzerInjectionPoint(2);
function f10(a11, a12) {
FuzzerInjectionPoint(3);
    for (let [i16, i17] = (() => {
FuzzerInjectionPoint(4);
            0 & 0;
FuzzerInjectionPoint(5);
            return [0, 10];
FuzzerInjectionPoint(6);
        })();

        i16;

        ) {
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    return 0;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
Object.defineProperty(v9, Symbol.replace, { enumerable: true, value: f10 });