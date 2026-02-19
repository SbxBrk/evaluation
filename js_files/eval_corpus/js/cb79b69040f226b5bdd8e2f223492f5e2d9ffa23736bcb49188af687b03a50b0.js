
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    function f2() {
FuzzerInjectionPoint(3);
        const v3 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(4);
        v3.fill(v3);
FuzzerInjectionPoint(5);
        const v5 = v3.pop();
FuzzerInjectionPoint(6);
        v5.flat();
FuzzerInjectionPoint(7);
        const v7 = v5.fill(f2);
FuzzerInjectionPoint(8);
        v7[4] = v7;
FuzzerInjectionPoint(9);
        for (let i9 = 0;

            (() => {
FuzzerInjectionPoint(11);
                const v11 = i9 < 7;
FuzzerInjectionPoint(12);
                function f12() {
FuzzerInjectionPoint(13);
                    for (let v13 = 0; v13 < 5; v13++) {
FuzzerInjectionPoint(14);
                        const v14 = { 68: v13 };
FuzzerInjectionPoint(15);
                    }
FuzzerInjectionPoint(16);
                    return f12;
FuzzerInjectionPoint(17);
                }
FuzzerInjectionPoint(18);
                f12();
FuzzerInjectionPoint(19);
                f12();
FuzzerInjectionPoint(20);
                f12();
FuzzerInjectionPoint(21);
                return v11;
FuzzerInjectionPoint(22);
            })();

            i9++) {
FuzzerInjectionPoint(24);
        }
FuzzerInjectionPoint(25);
        for (let v21 = 0; v21 < 5; v21++) {
FuzzerInjectionPoint(26);
        }
FuzzerInjectionPoint(27);
        return f0;
FuzzerInjectionPoint(28);
    }
FuzzerInjectionPoint(29);
    const v23 = ([f0,f0,f0,f0,f0]).concat();
FuzzerInjectionPoint(30);
    v23.concat(v23, f0);
FuzzerInjectionPoint(31);
    f2();
FuzzerInjectionPoint(32);
    f2();
FuzzerInjectionPoint(33);
    return f0;
FuzzerInjectionPoint(34);
}
FuzzerInjectionPoint(35);
f0(f0);
FuzzerInjectionPoint(36);
f0(f0);
FuzzerInjectionPoint(37);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(38);
f0(f0);