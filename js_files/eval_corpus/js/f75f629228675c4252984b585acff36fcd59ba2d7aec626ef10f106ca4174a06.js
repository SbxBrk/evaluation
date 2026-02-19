
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v4 = a1 % a1;
FuzzerInjectionPoint(3);
    a1 >>> a1;
FuzzerInjectionPoint(4);
    a1--;
FuzzerInjectionPoint(5);
    try { Uint8Array(v4, a2); } catch (e) {}
FuzzerInjectionPoint(6);
    for (let v9 = 0; v9 < 5; v9++) {
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    const v10 = [-128,1,-4294967296];
FuzzerInjectionPoint(9);
    function f11() {
FuzzerInjectionPoint(10);
        v10[2];
FuzzerInjectionPoint(11);
        let v13 = 0;
FuzzerInjectionPoint(12);
        while ((() => {
FuzzerInjectionPoint(13);
                const v15 = v13 < 6;
FuzzerInjectionPoint(14);
                !v15;
FuzzerInjectionPoint(15);
                return v15;
FuzzerInjectionPoint(16);
            })()) {
FuzzerInjectionPoint(17);
            v13++;
FuzzerInjectionPoint(18);
        }
FuzzerInjectionPoint(19);
        return v10;
FuzzerInjectionPoint(20);
    }
FuzzerInjectionPoint(21);
    f11();
FuzzerInjectionPoint(22);
    %PrepareFunctionForOptimization(f11);
FuzzerInjectionPoint(23);
    %OptimizeMaglevOnNextCall(f11);
FuzzerInjectionPoint(24);
    f11();
FuzzerInjectionPoint(25);
    return f0;
FuzzerInjectionPoint(26);
}
FuzzerInjectionPoint(27);
const t26 = f0();
FuzzerInjectionPoint(28);
t26();
FuzzerInjectionPoint(29);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(30);
f0();
FuzzerInjectionPoint(31);