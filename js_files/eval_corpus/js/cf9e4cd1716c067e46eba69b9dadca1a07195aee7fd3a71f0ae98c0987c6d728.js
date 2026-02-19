
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
[];
FuzzerInjectionPoint(2);
[51239,-14,58397,-9007199254740992,-3,-4294967296,-65536,52313];
FuzzerInjectionPoint(3);
[];
FuzzerInjectionPoint(4);
function f14() {
FuzzerInjectionPoint(5);
    function f15(a16) {
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    function f18(a19, a20, a21) {
FuzzerInjectionPoint(8);
        const v23 = f15 * 23588;
FuzzerInjectionPoint(9);
        v23 ** v23;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    f18.d = f18;
FuzzerInjectionPoint(12);
    f18();
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f14();
FuzzerInjectionPoint(15);
const v27 = f14();
FuzzerInjectionPoint(16);
%OptimizeMaglevOnNextCall(f14);
FuzzerInjectionPoint(17);
f14(v27, "valueOf");
FuzzerInjectionPoint(18);