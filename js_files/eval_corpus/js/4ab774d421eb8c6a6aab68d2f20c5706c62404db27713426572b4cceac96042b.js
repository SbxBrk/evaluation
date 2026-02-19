
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v16 = new Float32Array(396);
FuzzerInjectionPoint(2);
function f17(a18) {
FuzzerInjectionPoint(3);
    return 9;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
v16.valueOf = f17;
FuzzerInjectionPoint(6);
v16[206] = v16;
FuzzerInjectionPoint(7);
function f27(a28, a29) {
FuzzerInjectionPoint(8);
    class C30 {

        constructor(a32, a33) {
FuzzerInjectionPoint(10);
        }

    }
FuzzerInjectionPoint(12);
    return f27;
FuzzerInjectionPoint(13);
}