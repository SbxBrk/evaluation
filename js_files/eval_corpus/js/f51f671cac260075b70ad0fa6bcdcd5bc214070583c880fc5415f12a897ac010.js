
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    const v3 = new Int16Array(7);
FuzzerInjectionPoint(3);
    v3[6];
FuzzerInjectionPoint(4);
    const v6 = new Uint32Array();
FuzzerInjectionPoint(5);
    const v7 = [-596992.2717851705,1.3656356845740762e+308];
FuzzerInjectionPoint(6);
    function f8(a9, a10) {
FuzzerInjectionPoint(7);
        return v7;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    function f11(a12, a13) {
FuzzerInjectionPoint(10);
        class C14 {

        }
FuzzerInjectionPoint(12);
        C14.valueOf(a13, v6);
FuzzerInjectionPoint(13);
        return a13;
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    v3[6];
FuzzerInjectionPoint(16);
    return Uint32Array;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
f1();
FuzzerInjectionPoint(19);
f1();
FuzzerInjectionPoint(20);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(21);
f1();