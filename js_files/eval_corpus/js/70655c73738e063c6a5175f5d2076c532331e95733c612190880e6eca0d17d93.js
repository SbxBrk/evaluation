
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    return a3;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
let v4 = undefined;
FuzzerInjectionPoint(5);
function f5() {
FuzzerInjectionPoint(6);
    const v6 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(7);
    const v7 = v6.fill;
FuzzerInjectionPoint(8);
    try { new v7(f0); } catch (e) {}
FuzzerInjectionPoint(9);
    for (let v9 = 0; v9 < 5; v9++) {
FuzzerInjectionPoint(10);
        const v10 = v6[v9];
FuzzerInjectionPoint(11);
        Math.expm1(Math);
FuzzerInjectionPoint(12);
        class C13 {

        }
FuzzerInjectionPoint(14);
        const t13 = C13.constructor;
FuzzerInjectionPoint(15);
        t13(v6).arguments;
FuzzerInjectionPoint(16);
        let v17 = v4--;
FuzzerInjectionPoint(17);
        v17++;
FuzzerInjectionPoint(18);
        const v19 = ~v17;
FuzzerInjectionPoint(19);
        v19 + v19;
FuzzerInjectionPoint(20);
        const v22 = ([v10]).pop();
FuzzerInjectionPoint(21);
        v22 + v22;
FuzzerInjectionPoint(22);
    }
FuzzerInjectionPoint(23);
    function f24(a25) {
FuzzerInjectionPoint(24);
        return a25;
FuzzerInjectionPoint(25);
    }
FuzzerInjectionPoint(26);
    f24.constructor;
FuzzerInjectionPoint(27);
}
FuzzerInjectionPoint(28);
f5();
FuzzerInjectionPoint(29);
f5();
FuzzerInjectionPoint(30);
%OptimizeMaglevOnNextCall(f5);
FuzzerInjectionPoint(31);
f5();