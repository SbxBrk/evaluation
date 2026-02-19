
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = new Uint8Array(255);
FuzzerInjectionPoint(2);
new Int16Array(v5);
FuzzerInjectionPoint(3);
for (let i22 = 0, i23 = 10;

    i22;

    (() => {
FuzzerInjectionPoint(6);
        class C26 {

        }
FuzzerInjectionPoint(8);
    })()) {
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
Uint16Array.g = Uint16Array;