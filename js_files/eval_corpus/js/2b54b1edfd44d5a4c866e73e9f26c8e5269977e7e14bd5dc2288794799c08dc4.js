
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function f1(a2, a3, a4, a5) {
FuzzerInjectionPoint(3);
    }
FuzzerInjectionPoint(4);
    const v6 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(5);
    for (let v7 = 0; v7 < 5; v7++) {
FuzzerInjectionPoint(6);
        for (let i = 0; i < 50; i++) {
FuzzerInjectionPoint(7);
            f1 ?? f1;
FuzzerInjectionPoint(8);
            const v9 = {};
FuzzerInjectionPoint(9);
            function f10(a11, a12, a13) {
FuzzerInjectionPoint(10);
                [268435439,-7760607,1000];
FuzzerInjectionPoint(11);
                f10(a12);
FuzzerInjectionPoint(12);
            }
FuzzerInjectionPoint(13);
        }
FuzzerInjectionPoint(14);
        v6[0];
FuzzerInjectionPoint(15);
    }
FuzzerInjectionPoint(16);
    function f17(a18, a19, a20) {
FuzzerInjectionPoint(17);
        const v23 = new SharedArrayBuffer(862);
FuzzerInjectionPoint(18);
        const v25 = new DataView(v23);
FuzzerInjectionPoint(19);
        return v25.getInt8();
FuzzerInjectionPoint(20);
    }
FuzzerInjectionPoint(21);
    f17(f17(f17, f17));
FuzzerInjectionPoint(22);
}
FuzzerInjectionPoint(23);
f0();
FuzzerInjectionPoint(24);
f0();
FuzzerInjectionPoint(25);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(26);
f0();
FuzzerInjectionPoint(27);