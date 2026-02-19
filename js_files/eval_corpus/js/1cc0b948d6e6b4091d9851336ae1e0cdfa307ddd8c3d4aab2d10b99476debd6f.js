
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v1 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(3);
    function f2(a3, a4, a5) {
FuzzerInjectionPoint(4);
        return f0;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    f2();
FuzzerInjectionPoint(7);
    for (let v7 = 0; v7 < 5; v7++) {
FuzzerInjectionPoint(8);
        function f8(a9, a10, a11) {
FuzzerInjectionPoint(9);
            return f8;
FuzzerInjectionPoint(10);
        }
FuzzerInjectionPoint(11);
        const v15 = 268435440 >> ~268435440;
FuzzerInjectionPoint(12);
        function f16() {
FuzzerInjectionPoint(13);
            const v18 = Array(v15);
FuzzerInjectionPoint(14);
            for (let v19 = 0; v19 < 5; v19++) {
FuzzerInjectionPoint(15);
                v18 == v18;
FuzzerInjectionPoint(16);
            }
FuzzerInjectionPoint(17);
            return v18;
FuzzerInjectionPoint(18);
        }
FuzzerInjectionPoint(19);
        f16();
FuzzerInjectionPoint(20);
        f16();
FuzzerInjectionPoint(21);
        let v23 = 3586;
FuzzerInjectionPoint(22);
        v23--;
FuzzerInjectionPoint(23);
        const v25 = new Uint16Array();
FuzzerInjectionPoint(24);
        v25.slice();
FuzzerInjectionPoint(25);
        function f27() {
FuzzerInjectionPoint(26);
            for (let v28 = 0; v28 < 5; v28++) {
FuzzerInjectionPoint(27);
            }
FuzzerInjectionPoint(28);
            const v29 = {};
FuzzerInjectionPoint(29);
        }
FuzzerInjectionPoint(30);
        f27();
FuzzerInjectionPoint(31);
        v1[v7] * v1;
FuzzerInjectionPoint(32);
    }
FuzzerInjectionPoint(33);
    return f0;
FuzzerInjectionPoint(34);
}
FuzzerInjectionPoint(35);
f0();
FuzzerInjectionPoint(36);
f0();
FuzzerInjectionPoint(37);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(38);
f0();
FuzzerInjectionPoint(39);