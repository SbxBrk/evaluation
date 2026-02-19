
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    for (let v1 = 0; v1 < 5; v1++) {
FuzzerInjectionPoint(3);
        const v2 = -v1;
FuzzerInjectionPoint(4);
        %OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(5);
        function f3(a4, a5) {
FuzzerInjectionPoint(6);
            const v7 = new ArrayBuffer();
FuzzerInjectionPoint(7);
            const v9 = new DataView(v7);
FuzzerInjectionPoint(8);
            let v10;
FuzzerInjectionPoint(9);
            try { v10 = v9.getUint8(); } catch (e) {}
FuzzerInjectionPoint(10);
            return v10;
FuzzerInjectionPoint(11);
        }
FuzzerInjectionPoint(12);
        const v11 = f3(v1, v2);
FuzzerInjectionPoint(13);
        try { v2(f0, v11, v11, f0); } catch (e) {}
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    return f0;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
const v13 = f0();
FuzzerInjectionPoint(18);
f0();
FuzzerInjectionPoint(19);
v13();
FuzzerInjectionPoint(20);