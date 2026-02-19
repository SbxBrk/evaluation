
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 256;
FuzzerInjectionPoint(2);
const v1 = v0--;
FuzzerInjectionPoint(3);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(4);
    const v7 = Math.abs(v0);
FuzzerInjectionPoint(5);
    function f8(a9, a10, a11) {
FuzzerInjectionPoint(6);
        function f13(a14, a15, a16) {
FuzzerInjectionPoint(7);
            a15.toString().substr(a11);
FuzzerInjectionPoint(8);
            a15(a14, v7);
FuzzerInjectionPoint(9);
            return a15;
FuzzerInjectionPoint(10);
        }
FuzzerInjectionPoint(11);
        try { f13(Math, a10, a3); } catch (e) {}
FuzzerInjectionPoint(12);
        f13(4, f13);
FuzzerInjectionPoint(13);
        return 4;
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    try { f8(); } catch (e) {}
FuzzerInjectionPoint(16);
    return Math;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
const v23 = f2(v0, f2, f2);
FuzzerInjectionPoint(19);
f2();
FuzzerInjectionPoint(20);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(21);
f2(v23, v1, v1);
FuzzerInjectionPoint(22);