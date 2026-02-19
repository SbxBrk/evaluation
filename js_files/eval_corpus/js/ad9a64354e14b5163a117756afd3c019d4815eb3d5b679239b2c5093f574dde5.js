
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
async function f4(a5, a6, a7) {
FuzzerInjectionPoint(5);
    function f8(a9, a10) {
FuzzerInjectionPoint(6);
        return a6;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    a5.then = f8;
FuzzerInjectionPoint(9);
    return f0;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const v11 = f4();
FuzzerInjectionPoint(12);
v11.then(undefined, f0);
FuzzerInjectionPoint(13);
f4(v11);
FuzzerInjectionPoint(14);