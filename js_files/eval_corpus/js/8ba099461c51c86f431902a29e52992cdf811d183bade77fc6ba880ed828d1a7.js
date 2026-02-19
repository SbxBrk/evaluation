
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Float64Array(6);
FuzzerInjectionPoint(2);
function f4() {
FuzzerInjectionPoint(3);
    let v5 = 0;
FuzzerInjectionPoint(4);
    while ((() => {
FuzzerInjectionPoint(5);
            v2.length ||= 2986;
FuzzerInjectionPoint(6);
            return v5 < 30271;
FuzzerInjectionPoint(7);
        })()) {
FuzzerInjectionPoint(8);
        v5++;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const v9 = f4.prototype;
FuzzerInjectionPoint(12);
v9.constructor(v9);
FuzzerInjectionPoint(13);