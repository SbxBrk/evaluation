
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint8ClampedArray(458);
FuzzerInjectionPoint(2);
const v7 = new Uint16Array(127, 458, 127);
FuzzerInjectionPoint(3);
const t2 = v7.constructor;
FuzzerInjectionPoint(4);
new t2(v2);
FuzzerInjectionPoint(5);
function f10() {
FuzzerInjectionPoint(6);
    function* f11(a12, a13, a14, a15) {
FuzzerInjectionPoint(7);
        return a14;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    return v2;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);