
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    const v2 = [-1000000000000.0,-367.81301734010196,-476.74454452527516,-2.6076772957175923e+306,1.7976931348623157e+308,0.11176331082589741,Infinity,1000000.0];
FuzzerInjectionPoint(4);
    try { v2(); } catch (e) {}
FuzzerInjectionPoint(5);
    const v4 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(6);
    function f5() {
FuzzerInjectionPoint(7);
        async function f6(a7, a8, a9) {
FuzzerInjectionPoint(8);
        }
FuzzerInjectionPoint(9);
        f6(F0, F0, f6);
FuzzerInjectionPoint(10);
        16 || v4;
FuzzerInjectionPoint(11);
        return this;
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    f5();
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
function f14(a15, a16) {
FuzzerInjectionPoint(16);
    for (let v17 = 0; v17 < 5; v17++) {
FuzzerInjectionPoint(17);
        new F0();
FuzzerInjectionPoint(18);
    }
FuzzerInjectionPoint(19);
    return a15;
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
f14(F0, F0);
FuzzerInjectionPoint(22);
f14();
FuzzerInjectionPoint(23);
%OptimizeFunctionOnNextCall(f14);
FuzzerInjectionPoint(24);
f14();
FuzzerInjectionPoint(25);