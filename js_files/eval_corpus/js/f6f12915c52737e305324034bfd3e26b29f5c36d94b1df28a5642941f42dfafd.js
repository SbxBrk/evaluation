
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    function f4(a5, a6, a7) {
FuzzerInjectionPoint(3);
        function f8() {
FuzzerInjectionPoint(4);
            const v9 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(5);
            for (let v10 = 0; v10 < 5; v10++) {
FuzzerInjectionPoint(6);
                const v11 = v9[v10];
FuzzerInjectionPoint(7);
                v11 * v9;
FuzzerInjectionPoint(8);
                v9 != v11;
FuzzerInjectionPoint(9);
            }
FuzzerInjectionPoint(10);
            return f8;
FuzzerInjectionPoint(11);
        }
FuzzerInjectionPoint(12);
        f8();
FuzzerInjectionPoint(13);
        return { ...f4 };
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    try { f4(f0, a2, a2); } catch (e) {}
FuzzerInjectionPoint(16);
    function f19(a20) {
FuzzerInjectionPoint(17);
        const t16 = { a: -4294967295 };
FuzzerInjectionPoint(18);
        t16.b = Uint8Array;
FuzzerInjectionPoint(19);
        return a1;
FuzzerInjectionPoint(20);
    }
FuzzerInjectionPoint(21);
    f19(a2);
FuzzerInjectionPoint(22);
    function f24(a25) {
FuzzerInjectionPoint(23);
        return a25;
FuzzerInjectionPoint(24);
    }
FuzzerInjectionPoint(25);
    Uint16Array.toString = f24;
FuzzerInjectionPoint(26);
    return f0;
FuzzerInjectionPoint(27);
}
FuzzerInjectionPoint(28);
const v26 = f0();
FuzzerInjectionPoint(29);
const v27 = f0();
FuzzerInjectionPoint(30);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(31);
f0(v26, f0, v27);
FuzzerInjectionPoint(32);