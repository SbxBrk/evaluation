
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
[];
FuzzerInjectionPoint(2);
function f5() {
FuzzerInjectionPoint(3);
    let v6 = -163530867;
FuzzerInjectionPoint(4);
    v6++;
FuzzerInjectionPoint(5);
    function f8(a9) {
FuzzerInjectionPoint(6);
        Date.parse();
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    function f13(a14, a15, a16) {
FuzzerInjectionPoint(9);
        a15 ?? a15;
FuzzerInjectionPoint(10);
        a16 ?? a16;
FuzzerInjectionPoint(11);
        const v20 = f8 * 23588;
FuzzerInjectionPoint(12);
        v20 ** v20;
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    f13.d = f13;
FuzzerInjectionPoint(15);
    f13();
FuzzerInjectionPoint(16);
    class C23 {

    }
FuzzerInjectionPoint(18);
    C23.name = C23;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
f5();
FuzzerInjectionPoint(21);
f5 ?? f5;
FuzzerInjectionPoint(22);
f5();
FuzzerInjectionPoint(23);
%OptimizeMaglevOnNextCall(f5);
FuzzerInjectionPoint(24);
f5();