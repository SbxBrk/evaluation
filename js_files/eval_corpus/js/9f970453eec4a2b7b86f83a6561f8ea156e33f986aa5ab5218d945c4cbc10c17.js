
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    const v2 = [9007199254740990,-9007199254740990,256];
FuzzerInjectionPoint(3);
    function f3() {
FuzzerInjectionPoint(4);
        let v4 = undefined;
FuzzerInjectionPoint(5);
        for (let v5 = 0; v5 < 5; v5++) {
FuzzerInjectionPoint(6);
            v4--;
FuzzerInjectionPoint(7);
            const v7 = [f3,f3];
FuzzerInjectionPoint(8);
            try { v7.every(v5); } catch (e) {}
FuzzerInjectionPoint(9);
        }
FuzzerInjectionPoint(10);
        return f0;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    f3();
FuzzerInjectionPoint(13);
    let v10;
FuzzerInjectionPoint(14);
    try { v10 = v2.reduceRight(a1); } catch (e) {}
FuzzerInjectionPoint(15);
    return v10;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
const v11 = f0();
FuzzerInjectionPoint(18);
f0(v11);
FuzzerInjectionPoint(19);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(20);
f0(v11);
FuzzerInjectionPoint(21);