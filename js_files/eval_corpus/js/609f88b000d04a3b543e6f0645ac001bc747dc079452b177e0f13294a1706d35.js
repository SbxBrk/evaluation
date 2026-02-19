
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [65536];
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    function f4(a5) {
FuzzerInjectionPoint(4);
        const v7 = Math.hypot(a5);
FuzzerInjectionPoint(5);
        const v8 = {

            a: -4294967295,

            1: f4,

            f: Uint8Array,

            e: v7,

            127: v0,

        };
FuzzerInjectionPoint(12);
        return a5;
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    f4(-4294967295);
FuzzerInjectionPoint(15);
    return Uint8Array;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f2();
FuzzerInjectionPoint(18);
f2();
FuzzerInjectionPoint(19);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(20);
f2();