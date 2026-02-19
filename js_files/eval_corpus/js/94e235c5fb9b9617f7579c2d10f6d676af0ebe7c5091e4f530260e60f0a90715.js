
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
new Int32Array(256);
FuzzerInjectionPoint(4);
class C7 {

    static {
FuzzerInjectionPoint(6);
        function f9(a10) {
FuzzerInjectionPoint(7);
            return arguments.constructor;
FuzzerInjectionPoint(8);
        }
FuzzerInjectionPoint(9);
        f9(f9);
FuzzerInjectionPoint(10);
        f9();
FuzzerInjectionPoint(11);
        %OptimizeFunctionOnNextCall(f9);
FuzzerInjectionPoint(12);
        f9(f9);
FuzzerInjectionPoint(13);
    }

}
FuzzerInjectionPoint(15);
C7.then = f0;
FuzzerInjectionPoint(16);
new Uint16Array(1891791155);
FuzzerInjectionPoint(17);
new Uint8ClampedArray(1891791155);
FuzzerInjectionPoint(18);
async function f22(a23, a24, a25) {
FuzzerInjectionPoint(19);
    (await C7).call(a24, f22, a23, a23);
FuzzerInjectionPoint(20);
    return 9007199254740990;
FuzzerInjectionPoint(21);
}